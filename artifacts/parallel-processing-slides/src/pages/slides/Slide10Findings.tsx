export default function Slide10Findings() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        backgroundColor: "#1C2541",
        fontFamily: "'Inter', sans-serif",
        color: "#FFFFFF",
        position: "relative",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          flex: 1,
          padding: "7vh 8vw 0",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "row",
          gap: "6vw",
        }}
      >
        <div style={{ flex: "0 0 30vw", display: "flex", flexDirection: "column", justifyContent: "center", gap: "3vh" }}>
          <div
            style={{
              width: "7vw",
              height: "7vw",
              borderRadius: "50%",
              border: "0.15vw solid rgba(255,255,255,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "5vw",
                height: "5vw",
                borderRadius: "50%",
                backgroundColor: "rgba(255,255,255,0.1)",
              }}
            />
          </div>
          <h2
            style={{
              fontSize: "3.5vw",
              fontWeight: 700,
              margin: 0,
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
            }}
          >
            Key Findings
          </h2>
          <p
            style={{
              fontSize: "1.4vw",
              color: "rgba(255,255,255,0.6)",
              margin: 0,
              lineHeight: 1.55,
            }}
          >
            Parallel Image Processing System — April 2026
          </p>
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "2.5vh" }}>
          <div style={{ display: "flex", gap: "2vw", alignItems: "flex-start" }}>
            <div
              style={{
                flexShrink: 0,
                width: "2.2vw",
                height: "2.2vw",
                borderRadius: "50%",
                border: "0.15vw solid rgba(255,255,255,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.9vw",
                color: "rgba(255,255,255,0.6)",
                marginTop: "0.2vh",
              }}
            >
              1
            </div>
            <p style={{ fontSize: "1.3vw", lineHeight: 1.55, color: "rgba(255,255,255,0.85)", margin: 0 }}>
              Worker Threads + SharedArrayBuffer enable true OS-level parallelism in Node.js — not simulated concurrency
            </p>
          </div>

          <div style={{ display: "flex", gap: "2vw", alignItems: "flex-start" }}>
            <div
              style={{
                flexShrink: 0,
                width: "2.2vw",
                height: "2.2vw",
                borderRadius: "50%",
                border: "0.15vw solid rgba(255,255,255,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.9vw",
                color: "rgba(255,255,255,0.6)",
                marginTop: "0.2vh",
              }}
            >
              2
            </div>
            <p style={{ fontSize: "1.3vw", lineHeight: 1.55, color: "rgba(255,255,255,0.85)", margin: 0 }}>
              Data-parallel decomposition maps cleanly to pixel-independent operations — the stripe partition is the core insight
            </p>
          </div>

          <div style={{ display: "flex", gap: "2vw", alignItems: "flex-start" }}>
            <div
              style={{
                flexShrink: 0,
                width: "2.2vw",
                height: "2.2vw",
                borderRadius: "50%",
                border: "0.15vw solid rgba(255,255,255,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.9vw",
                color: "rgba(255,255,255,0.6)",
                marginTop: "0.2vh",
              }}
            >
              3
            </div>
            <p style={{ fontSize: "1.3vw", lineHeight: 1.55, color: "rgba(255,255,255,0.85)", margin: 0 }}>
              Speedup is bounded by Amdahl's Law — shared sequential setup cost caps gains regardless of thread count
            </p>
          </div>

          <div style={{ display: "flex", gap: "2vw", alignItems: "flex-start" }}>
            <div
              style={{
                flexShrink: 0,
                width: "2.2vw",
                height: "2.2vw",
                borderRadius: "50%",
                border: "0.15vw solid rgba(255,255,255,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.9vw",
                color: "rgba(255,255,255,0.6)",
                marginTop: "0.2vh",
              }}
            >
              4
            </div>
            <p style={{ fontSize: "1.3vw", lineHeight: 1.55, color: "rgba(255,255,255,0.85)", margin: 0 }}>
              Convolution operations (blur, edge) scale less than point operations (grayscale, threshold) due to kernel read overlap
            </p>
          </div>

          <div style={{ display: "flex", gap: "2vw", alignItems: "flex-start" }}>
            <div
              style={{
                flexShrink: 0,
                width: "2.2vw",
                height: "2.2vw",
                borderRadius: "50%",
                border: "0.15vw solid rgba(255,255,255,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.9vw",
                color: "rgba(255,255,255,0.6)",
                marginTop: "0.2vh",
              }}
            >
              5
            </div>
            <p style={{ fontSize: "1.3vw", lineHeight: 1.55, color: "rgba(255,255,255,0.85)", margin: 0 }}>
              Node.js is a viable host for compute-intensive parallel workloads — Worker Threads break the single-core ceiling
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
          borderTop: "0.1vh solid rgba(255,255,255,0.1)",
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.85vw",
          color: "rgba(255,255,255,0.45)",
          textTransform: "uppercase",
        }}
      >
        <span>Computer Science Dept.</span>
        <span>10</span>
      </div>
    </div>
  );
}
