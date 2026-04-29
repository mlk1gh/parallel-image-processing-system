export default function Slide04SharedBuffer() {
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
          SharedArrayBuffer Setup
        </h2>
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "1vw", opacity: 0.8 }}>
          03 / 10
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
            imageProcessing.ts — runParallelOperation()
          </div>

          <div
            style={{
              backgroundColor: "#111827",
              borderRadius: "0.6vw",
              padding: "3vh 3vw",
              fontFamily: "'DM Mono', monospace",
              fontSize: "1.5vw",
              lineHeight: 1.65,
              color: "#E2E8F0",
              boxSizing: "border-box",
            }}
          >
            <div>
              <span style={{ color: "#6EE7B7" }}>{"// Allocate shared memory for the pixel buffer"}</span>
            </div>
            <div>
              <span style={{ color: "#93C5FD" }}>const </span>
              <span style={{ color: "#E2E8F0" }}>sharedBuffer </span>
              <span style={{ color: "#93C5FD" }}>= new </span>
              <span style={{ color: "#FCD34D" }}>SharedArrayBuffer</span>
              <span style={{ color: "#E2E8F0" }}>(pixelData.byteLength);</span>
            </div>
            <div>
              <span style={{ color: "#93C5FD" }}>const </span>
              <span style={{ color: "#E2E8F0" }}>sharedArray </span>
              <span style={{ color: "#93C5FD" }}>= new </span>
              <span style={{ color: "#FCD34D" }}>Uint8ClampedArray</span>
              <span style={{ color: "#E2E8F0" }}>(sharedBuffer);</span>
            </div>
            <div>
              <span style={{ color: "#E2E8F0" }}>sharedArray.</span>
              <span style={{ color: "#C4B5FD" }}>set</span>
              <span style={{ color: "#E2E8F0" }}>(pixelData);</span>
            </div>
            <div style={{ marginTop: "1.5vh" }}>
              <span style={{ color: "#6EE7B7" }}>{"// Compute per-worker row boundaries"}</span>
            </div>
            <div>
              <span style={{ color: "#93C5FD" }}>const </span>
              <span style={{ color: "#E2E8F0" }}>rowsPerWorker </span>
              <span style={{ color: "#E2E8F0" }}>= </span>
              <span style={{ color: "#FCD34D" }}>Math</span>
              <span style={{ color: "#E2E8F0" }}>.</span>
              <span style={{ color: "#C4B5FD" }}>ceil</span>
              <span style={{ color: "#E2E8F0" }}>(height / NUM_CORES);</span>
            </div>
          </div>
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "3vh", paddingTop: "4vh" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "2vh" }}>
            <div
              style={{
                backgroundColor: "#F5F7FA",
                padding: "2.5vh 2vw",
                borderRadius: "0.5vw",
                borderLeft: "0.4vw solid #1C2541",
              }}
            >
              <div style={{ fontFamily: "'DM Mono', monospace", color: "#888888", fontSize: "0.85vw", textTransform: "uppercase", marginBottom: "1vh" }}>
                Why SharedArrayBuffer?
              </div>
              <p style={{ fontSize: "1.2vw", lineHeight: 1.55, color: "#333333", margin: 0 }}>
                A normal Buffer cannot be shared between threads — it would be copied. SharedArrayBuffer lives in a single memory region accessible to all workers with zero serialization cost.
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
                Uint8ClampedArray
              </div>
              <p style={{ fontSize: "1.2vw", lineHeight: 1.55, color: "#333333", margin: 0 }}>
                A typed array view of the shared buffer. Values clamp automatically to 0–255 — exactly what RGBA pixel channels require.
              </p>
            </div>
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
        <span>04</span>
      </div>
    </div>
  );
}
