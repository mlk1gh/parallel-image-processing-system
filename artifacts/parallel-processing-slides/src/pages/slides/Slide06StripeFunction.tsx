export default function Slide06StripeFunction() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        backgroundColor: "#FFFFFF",
        fontFamily: "'Inter', sans-serif",
        color: "#333333",
        position: "relative",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          height: "15vh",
          backgroundColor: "#1C2541",
          color: "#FFFFFF",
          padding: "4vh 8vw",
          boxSizing: "border-box",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 style={{ fontSize: "2.5vw", fontWeight: 600, margin: 0, letterSpacing: "-0.01em" }}>
          The Stripe Processing Function
        </h2>
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "1vw", opacity: 0.8 }}>
          05 / 10
        </div>
      </div>

      <div
        style={{
          flex: 1,
          padding: "4vh 8vw 2vh",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "row",
          gap: "5vw",
          alignItems: "flex-start",
        }}
      >
        <div style={{ flex: "0 0 55vw", display: "flex", flexDirection: "column", gap: "2vh" }}>
          <div style={{ fontFamily: "'DM Mono', monospace", color: "#888888", fontSize: "0.9vw", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            imageProcessing.ts — worker thread entry point
          </div>

          <div
            style={{
              backgroundColor: "#111827",
              borderRadius: "0.6vw",
              padding: "2.5vh 3vw",
              fontFamily: "'DM Mono', monospace",
              fontSize: "1.5vw",
              lineHeight: 1.6,
              color: "#E2E8F0",
              boxSizing: "border-box",
            }}
          >
            <div>
              <span style={{ color: "#93C5FD" }}>if </span>
              <span style={{ color: "#E2E8F0" }}>(!isMainThread && parentPort) {"{"}</span>
            </div>
            <div style={{ paddingLeft: "2vw" }}>
              <span style={{ color: "#93C5FD" }}>const </span>
              <span style={{ color: "#E2E8F0" }}>{"{"} op, pixelData, startByte, endByte {"}"} = workerData;</span>
            </div>
            <div style={{ paddingLeft: "2vw" }}>
              <span style={{ color: "#93C5FD" }}>const </span>
              <span style={{ color: "#E2E8F0" }}>data = </span>
              <span style={{ color: "#93C5FD" }}>new </span>
              <span style={{ color: "#FCD34D" }}>Uint8ClampedArray</span>
              <span style={{ color: "#E2E8F0" }}>(pixelData); </span>
              <span style={{ color: "#6EE7B7" }}>{"// view into shared mem"}</span>
            </div>
            <div style={{ marginTop: "1vh", paddingLeft: "2vw" }}>
              <span style={{ color: "#6EE7B7" }}>{"// Grayscale stripe: Y = 0.299R + 0.587G + 0.114B"}</span>
            </div>
            <div style={{ paddingLeft: "2vw" }}>
              <span style={{ color: "#93C5FD" }}>for </span>
              <span style={{ color: "#E2E8F0" }}>(</span>
              <span style={{ color: "#93C5FD" }}>let </span>
              <span style={{ color: "#E2E8F0" }}>i = startByte; i {"<"} endByte; i += 4) {"{"}</span>
            </div>
            <div style={{ paddingLeft: "4vw" }}>
              <span style={{ color: "#93C5FD" }}>const </span>
              <span style={{ color: "#E2E8F0" }}>gray = </span>
              <span style={{ color: "#FCD34D" }}>Math</span>
              <span style={{ color: "#E2E8F0" }}>.</span>
              <span style={{ color: "#C4B5FD" }}>round</span>
              <span style={{ color: "#E2E8F0" }}>(</span>
            </div>
            <div style={{ paddingLeft: "6vw" }}>
              <span style={{ color: "#E2E8F0" }}>0.299*data[i] + 0.587*data[i+1] + 0.114*data[i+2]);</span>
            </div>
            <div style={{ paddingLeft: "4vw" }}>
              <span style={{ color: "#E2E8F0" }}>data[i] = data[i+1] = data[i+2] = gray;</span>
            </div>
            <div style={{ paddingLeft: "2vw" }}>
              <span style={{ color: "#E2E8F0" }}>{"}"}</span>
            </div>
            <div style={{ paddingLeft: "2vw", marginTop: "1vh" }}>
              <span style={{ color: "#E2E8F0" }}>parentPort.</span>
              <span style={{ color: "#C4B5FD" }}>postMessage</span>
              <span style={{ color: "#E2E8F0" }}>(</span>
              <span style={{ color: "#FCA5A5" }}>'done'</span>
              <span style={{ color: "#E2E8F0" }}>);</span>
            </div>
            <div>
              <span style={{ color: "#E2E8F0" }}>{"}"}</span>
            </div>
          </div>
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "2.5vh", paddingTop: "4vh" }}>
          <div
            style={{
              backgroundColor: "#F5F7FA",
              padding: "2.5vh 2vw",
              borderRadius: "0.5vw",
              borderLeft: "0.4vw solid #1C2541",
            }}
          >
            <div style={{ fontFamily: "'DM Mono', monospace", color: "#888888", fontSize: "0.85vw", textTransform: "uppercase", marginBottom: "1vh" }}>
              Luminance Formula
            </div>
            <p style={{ fontSize: "1.2vw", lineHeight: 1.55, color: "#333333", margin: 0 }}>
              Y = 0.299R + 0.587G + 0.114B is the ITU-R BT.601 standard luminance coefficient. Human eyes are most sensitive to green, least to blue.
            </p>
          </div>
          <div
            style={{
              backgroundColor: "#F5F7FA",
              padding: "2.5vh 2vw",
              borderRadius: "0.5vw",
              borderLeft: "0.4vw solid #5C6B89",
            }}
          >
            <div style={{ fontFamily: "'DM Mono', monospace", color: "#888888", fontSize: "0.85vw", textTransform: "uppercase", marginBottom: "1vh" }}>
              Lock-Free Writes
            </div>
            <p style={{ fontSize: "1.2vw", lineHeight: 1.55, color: "#333333", margin: 0 }}>
              Each worker writes only to its own byte range — no overlap, no mutex needed. The stripe partition eliminates data races by design.
            </p>
          </div>
        </div>
      </div>

      <div
        style={{
          height: "8vh",
          padding: "0 8vw",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "0.1vh solid #E0E0E0",
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.85vw",
          color: "#888888",
          textTransform: "uppercase",
        }}
      >
        <span>Computer Science Dept.</span>
        <span>06</span>
      </div>
    </div>
  );
}
