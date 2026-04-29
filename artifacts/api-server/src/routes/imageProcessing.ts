import { Router, type IRouter } from "express";
import { processImage } from "../lib/imageProcessing";
import {
  ProcessImageBody,
  ListOperationsResponse,
  ProcessImageResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const OPERATIONS = [
  {
    id: "grayscale",
    name: "Grayscale Conversion",
    description:
      "Converts a color image to grayscale by computing luminance using the ITU-R BT.601 formula: Y = 0.299R + 0.587G + 0.114B. Each pixel is processed independently.",
    parallelStrategy: "Data-parallel: image buffer split into worker-thread stripes",
    category: "Color Transform",
  },
  {
    id: "blur",
    name: "Gaussian Blur",
    description:
      "Applies a box blur approximation to smooth the image, reducing noise and detail. Uses a configurable kernel radius (default 3).",
    parallelStrategy: "Row-striped: each worker processes a horizontal band of rows",
    category: "Spatial Filter",
  },
  {
    id: "edge_detection",
    name: "Edge Detection (Sobel)",
    description:
      "Detects edges using the Sobel operator — computes intensity gradients in X and Y directions, then combines them as sqrt(Gx^2+Gy^2). Highlights structural boundaries.",
    parallelStrategy: "Row-striped Sobel: gradient computation parallelized across row bands",
    category: "Feature Extraction",
  },
  {
    id: "threshold",
    name: "Image Thresholding",
    description:
      "Converts the image to binary (black/white) by classifying each pixel as above or below a configurable threshold value (0-255). Useful for segmentation.",
    parallelStrategy: "Data-parallel: pixel byte ranges assigned to independent workers",
    category: "Segmentation",
  },
  {
    id: "resize",
    name: "Resize Image",
    description:
      "Resizes the image to target dimensions using Lanczos resampling for high quality. Set target width and height; defaults to 50% of original size.",
    parallelStrategy: "Handled by libvips SIMD multi-threading internally via sharp",
    category: "Geometric Transform",
  },
];

/**
 * GET /api/operations
 * Returns available image processing operations with metadata.
 */
router.get("/operations", (_req, res): void => {
  const response = ListOperationsResponse.parse({ operations: OPERATIONS });
  res.json(response);
});

/**
 * POST /api/process
 * Processes an image with both sequential and parallel implementations.
 * Returns timing comparison and the processed image as a base64 PNG data URL.
 */
router.post("/process", async (req, res): Promise<void> => {
  const parsed = ProcessImageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { imageData, operation, params } = parsed.data;

  // Strip data URL prefix if present (e.g. "data:image/png;base64,...")
  const base64Data = imageData.includes(",")
    ? imageData.split(",")[1]!
    : imageData;

  let inputBuffer: Buffer;
  try {
    inputBuffer = Buffer.from(base64Data, "base64");
  } catch {
    res.status(400).json({ error: "Invalid base64 image data" });
    return;
  }

  req.log.info({ operation, bufferSize: inputBuffer.length }, "Processing image");

  const result = await processImage(inputBuffer, operation, params ?? {});

  const outputDataUrl = `data:image/png;base64,${result.outputBuffer.toString("base64")}`;

  const response = ProcessImageResponse.parse({
    outputImageData: outputDataUrl,
    operation,
    sequentialTimeMs: Math.round(result.sequentialTimeMs * 100) / 100,
    parallelTimeMs: Math.round(result.parallelTimeMs * 100) / 100,
    speedup: Math.round(result.speedup * 100) / 100,
    imageWidth: result.width,
    imageHeight: result.height,
    parallelStrategy: result.parallelStrategy,
  });

  res.json(response);
});

export default router;
