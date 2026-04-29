export default function Slide03DataParallel() {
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
          Data-Parallel Decomposition
        </h2>
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "1vw", opacity: 0.8 }}>
          02 / 10
        </div>
      </div>

      <div
        style={{
          flex: 1,
          padding: "5vh 8vw 2vh",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "row",
          gap: "6vw",
          alignItems: "flex-start",
        }}
      >
        <div style={{ flex: "0 0 38vw", display: "flex", flexDirection: "column", gap: "2vh" }}>
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              color: "#888888",
              fontSize: "0.95vw",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: "0.5vh",
            }}
          >
            Image Buffer — Horizontal Strip Partition
          </div>

          <div
            style={{
              border: "0.15vw solid #1C2541",
              borderRadius: "0.4vw",
              overflow: "hidden",
              width: "100%",
            }}
          >
            <div
              style={{
                backgroundColor: "#1C2541",
                height: "9.5vh",
                display: "flex",
                alignItems: "center",
                paddingLeft: "2vw",
                gap: "1.5vw",
              }}
            >
              <div
                style={{
                  width: "2vw",
                  height: "2vw",
                  borderRadius: "50%",
                  backgroundColor: "rgba(255,255,255,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.9vw",
                  color: "#FFFFFF",
                  fontWeight: 500,
                }}
              >
                0
              </div>
              <div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.9vw", color: "rgba(255,255,255,0.6)", textTransform: "uppercase" }}>Worker 0</div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "1vw", color: "#FFFFFF", fontWeight: 500 }}>rows 0 – 269</div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "#2D3E5C",
                height: "9.5vh",
                display: "flex",
                alignItems: "center",
                paddingLeft: "2vw",
                gap: "1.5vw",
                borderTop: "0.05vh solid rgba(255,255,255,0.1)",
              }}
            >
              <div
                style={{
                  width: "2vw",
                  height: "2vw",
                  borderRadius: "50%",
                  backgroundColor: "rgba(255,255,255,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.9vw",
                  color: "#FFFFFF",
                  fontWeight: 500,
                }}
              >
                1
              </div>
              <div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.9vw", color: "rgba(255,255,255,0.6)", textTransform: "uppercase" }}>Worker 1</div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "1vw", color: "#FFFFFF", fontWeight: 500 }}>rows 270 – 539</div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "#3E5270",
                height: "9.5vh",
                display: "flex",
                alignItems: "center",
                paddingLeft: "2vw",
                gap: "1.5vw",
                borderTop: "0.05vh solid rgba(255,255,255,0.1)",
              }}
            >
              <div
                style={{
                  width: "2vw",
                  height: "2vw",
                  borderRadius: "50%",
                  backgroundColor: "rgba(255,255,255,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.9vw",
                  color: "#FFFFFF",
                  fontWeight: 500,
                }}
              >
                2
              </div>
              <div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.9vw", color: "rgba(255,255,255,0.6)", textTransform: "uppercase" }}>Worker 2</div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "1vw", color: "#FFFFFF", fontWeight: 500 }}>rows 540 – 809</div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "#516282",
                height: "9.5vh",
                display: "flex",
                alignItems: "center",
                paddingLeft: "2vw",
                gap: "1.5vw",
                borderTop: "0.05vh solid rgba(255,255,255,0.1)",
              }}
            >
              <div
                style={{
                  width: "2vw",
                  height: "2vw",
                  borderRadius: "50%",
                  backgroundColor: "rgba(255,255,255,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.9vw",
                  color: "#FFFFFF",
                  fontWeight: 500,
                }}
              >
                3
              </div>
              <div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.9vw", color: "rgba(255,255,255,0.6)", textTransform: "uppercase" }}>Worker 3</div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "1vw", color: "#FFFFFF", fontWeight: 500 }}>rows 810 – 1079</div>
              </div>
            </div>
          </div>

          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.9vw",
              color: "#888888",
              borderTop: "0.1vh solid #E0E0E0",
              paddingTop: "1.5vh",
            }}
          >
            Each stripe processed independently in its own OS thread
          </div>
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "3.5vh", paddingTop: "1vh" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.2vh" }}>
            <div style={{ fontFamily: "'DM Mono', monospace", color: "#888888", fontSize: "0.95vw", textTransform: "uppercase" }}>Strategy</div>
            <p style={{ fontSize: "1.35vw", lineHeight: 1.55, color: "#333333", margin: 0, fontWeight: 500 }}>
              Divide the pixel buffer into N horizontal strips — one per CPU core
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.8vh" }}>
            <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
              <div style={{ width: "0.4vw", height: "0.4vw", borderRadius: "50%", backgroundColor: "#1C2541", marginTop: "0.7vh", flexShrink: 0 }} />
              <p style={{ fontSize: "1.2vw", lineHeight: 1.5, color: "#555555", margin: 0 }}>
                NUM_CORES = min(cpu_count, 4) — scales with hardware
              </p>
            </div>
            <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
              <div style={{ width: "0.4vw", height: "0.4vw", borderRadius: "50%", backgroundColor: "#1C2541", marginTop: "0.7vh", flexShrink: 0 }} />
              <p style={{ fontSize: "1.2vw", lineHeight: 1.5, color: "#555555", margin: 0 }}>
                Each strip is independent — pixels have no cross-strip dependencies for point operations
              </p>
            </div>
            <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
              <div style={{ width: "0.4vw", height: "0.4vw", borderRadius: "50%", backgroundColor: "#1C2541", marginTop: "0.7vh", flexShrink: 0 }} />
              <p style={{ fontSize: "1.2vw", lineHeight: 1.5, color: "#555555", margin: 0 }}>
                Same approach used in GPU shaders, OpenMP directives, and NumPy vectorization
              </p>
            </div>
            <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
              <div style={{ width: "0.4vw", height: "0.4vw", borderRadius: "50%", backgroundColor: "#1C2541", marginTop: "0.7vh", flexShrink: 0 }} />
              <p style={{ fontSize: "1.2vw", lineHeight: 1.5, color: "#555555", margin: 0 }}>
                SharedArrayBuffer enables zero-copy memory sharing — all workers read/write the same buffer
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
        <span>03</span>
      </div>
    </div>
  );
}
