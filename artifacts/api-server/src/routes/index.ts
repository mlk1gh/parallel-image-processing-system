import { Router, type IRouter } from "express";
import healthRouter from "./health";
import imageProcessingRouter from "./imageProcessing";

const router: IRouter = Router();

router.use(healthRouter);
router.use(imageProcessingRouter);

export default router;
