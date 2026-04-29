export default function Slide02Bottleneck() {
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
          The Sequential Bottleneck
        </h2>
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "1vw", opacity: 0.8 }}>
          01 / 10
        </div>
      </div>

      <div
        style={{
          flex: 1,
          padding: "6vh 8vw 2vh",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "row",
          gap: "6vw",
        }}
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "4.5vh" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5vh" }}>
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                color: "#888888",
                fontSize: "0.95vw",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              01. Pixel Volume
            </div>
            <h3 style={{ fontSize: "1.7vw", fontWeight: 600, margin: 0, color: "#1C2541" }}>
              2,073,600 Pixels Per Frame
            </h3>
            <p style={{ fontSize: "1.25vw", lineHeight: 1.55, color: "#555555", margin: 0 }}>
              A 1920×1080 image holds over 2 million pixels, each with 4 channels (RGBA). Every channel requires a computation on every pixel.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.5vh" }}>
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                color: "#888888",
                fontSize: "0.95vw",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              02. Single Thread
            </div>
            <h3 style={{ fontSize: "1.7vw", fontWeight: 600, margin: 0, color: "#1C2541" }}>
              One Pixel at a Time
            </h3>
            <p style={{ fontSize: "1.25vw", lineHeight: 1.55, color: "#555555", margin: 0 }}>
              Sequential processing visits each pixel in order on one thread. No other core can contribute — the event loop blocks until the loop completes.
            </p>
          </div>
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "4.5vh" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5vh" }}>
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                color: "#888888",
                fontSize: "0.95vw",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              03. Kernel Cost
            </div>
            <h3 style={{ fontSize: "1.7vw", fontWeight: 600, margin: 0, color: "#1C2541" }}>
              O(w × h × k²) Per Operation
            </h3>
            <p style={{ fontSize: "1.25vw", lineHeight: 1.55, color: "#555555", margin: 0 }}>
              Box blur and Sobel edge detection apply a k×k kernel at every pixel. A 3×3 kernel on a 1080p image means ~18 million kernel evaluations.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.5vh" }}>
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                color: "#888888",
                fontSize: "0.95vw",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              04. Idle Cores
            </div>
            <h3 style={{ fontSize: "1.7vw", fontWeight: 600, margin: 0, color: "#1C2541" }}>
              4–16 Cores Sitting Unused
            </h3>
            <p style={{ fontSize: "1.25vw", lineHeight: 1.55, color: "#555555", margin: 0 }}>
              Modern CPUs are multi-core by default. Sequential code leaves most of that capacity idle — parallel decomposition puts every core to work.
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
        <span>02</span>
      </div>
    </div>
  );
}
