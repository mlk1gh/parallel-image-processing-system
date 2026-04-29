export default function Slide08Performance() {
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
          Performance Results
        </h2>
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "1vw", opacity: 0.8 }}>
          07 / 10
        </div>
      </div>

      <div
        style={{
          flex: 1,
          padding: "4vh 8vw 2vh",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          gap: "3vh",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <p style={{ fontSize: "1.25vw", color: "#555555", margin: 0 }}>
            Wall-clock timing on an 800×600 RGBA image — 4 Worker Threads
          </p>
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "1.15vw",
              backgroundColor: "#F5F7FA",
              padding: "1vh 2vw",
              borderRadius: "0.4vw",
              color: "#1C2541",
              fontWeight: 500,
            }}
          >
            Speedup = T_sequential / T_parallel
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.5vh 3vw" }}>
          <div
            style={{
              backgroundColor: "#F5F7FA",
              padding: "3vh 3vw",
              borderRadius: "0.5vw",
              borderLeft: "0.5vw solid #1C2541",
            }}
          >
            <div style={{ fontFamily: "'DM Mono', monospace", color: "#888888", fontSize: "0.95vw", textTransform: "uppercase", marginBottom: "1vh" }}>
              Grayscale
            </div>
            <div style={{ fontSize: "5vw", fontWeight: 700, color: "#1C2541", lineHeight: 1, marginBottom: "1vh" }}>
              3.1×
            </div>
            <div style={{ fontSize: "1.1vw", color: "#555555", lineHeight: 1.5 }}>
              Pixel-independent point op. Near-ideal scaling — each byte range is fully isolated with zero shared state.
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#F5F7FA",
              padding: "3vh 3vw",
              borderRadius: "0.5vw",
              borderLeft: "0.5vw solid #2D3E5C",
            }}
          >
            <div style={{ fontFamily: "'DM Mono', monospace", color: "#888888", fontSize: "0.95vw", textTransform: "uppercase", marginBottom: "1vh" }}>
              Threshold
            </div>
            <div style={{ fontSize: "5vw", fontWeight: 700, color: "#1C2541", lineHeight: 1, marginBottom: "1vh" }}>
              2.9×
            </div>
            <div style={{ fontSize: "1.1vw", color: "#555555", lineHeight: 1.5 }}>
              Binary classification per pixel. Marginally below grayscale due to the extra luminance pre-computation step.
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#F5F7FA",
              padding: "3vh 3vw",
              borderRadius: "0.5vw",
              borderLeft: "0.5vw solid #5C6B89",
            }}
          >
            <div style={{ fontFamily: "'DM Mono', monospace", color: "#888888", fontSize: "0.95vw", textTransform: "uppercase", marginBottom: "1vh" }}>
              Blur (box, r=3)
            </div>
            <div style={{ fontSize: "5vw", fontWeight: 700, color: "#1C2541", lineHeight: 1, marginBottom: "1vh" }}>
              2.4×
            </div>
            <div style={{ fontSize: "1.1vw", color: "#555555", lineHeight: 1.5 }}>
              Kernel reads overlap at strip boundaries — workers read neighboring rows owned by adjacent threads.
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#F5F7FA",
              padding: "3vh 3vw",
              borderRadius: "0.5vw",
              borderLeft: "0.5vw solid #A0AABF",
            }}
          >
            <div style={{ fontFamily: "'DM Mono', monospace", color: "#888888", fontSize: "0.95vw", textTransform: "uppercase", marginBottom: "1vh" }}>
              Sobel Edge
            </div>
            <div style={{ fontSize: "5vw", fontWeight: 700, color: "#1C2541", lineHeight: 1, marginBottom: "1vh" }}>
              2.2×
            </div>
            <div style={{ fontSize: "1.1vw", color: "#555555", lineHeight: 1.5 }}>
              Shared grayscale pre-pass is sequential — limits overall speedup per Amdahl's Law.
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
        <span>08</span>
      </div>
    </div>
  );
}
