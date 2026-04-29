export default function Slide07Operations() {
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
          Five Operations, Five Strategies
        </h2>
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "1vw", opacity: 0.8 }}>
          06 / 10
        </div>
      </div>

      <div
        style={{
          flex: 1,
          padding: "4.5vh 8vw 2vh",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          gap: "2vh",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "10vw 18vw 1fr",
            gap: "0 3vw",
            borderBottom: "0.2vh solid #1C2541",
            paddingBottom: "1.5vh",
            marginBottom: "0.5vh",
          }}
        >
          <div style={{ fontFamily: "'DM Mono', monospace", color: "#888888", fontSize: "0.85vw", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            No.
          </div>
          <div style={{ fontFamily: "'DM Mono', monospace", color: "#888888", fontSize: "0.85vw", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Operation
          </div>
          <div style={{ fontFamily: "'DM Mono', monospace", color: "#888888", fontSize: "0.85vw", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Parallel Strategy
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "10vw 18vw 1fr",
            gap: "0 3vw",
            padding: "2vh 0",
            borderBottom: "0.1vh solid #E0E0E0",
            alignItems: "center",
          }}
        >
          <div style={{ fontFamily: "'DM Mono', monospace", color: "#888888", fontSize: "1vw" }}>01</div>
          <div style={{ fontSize: "1.4vw", fontWeight: 600, color: "#1C2541" }}>Grayscale</div>
          <div style={{ fontSize: "1.2vw", color: "#555555", lineHeight: 1.5 }}>
            Byte-range split across workers. Luminance formula (Y=0.299R+0.587G+0.114B) applied independently per stripe — fully data-parallel.
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "10vw 18vw 1fr",
            gap: "0 3vw",
            padding: "2vh 0",
            borderBottom: "0.1vh solid #E0E0E0",
            alignItems: "center",
          }}
        >
          <div style={{ fontFamily: "'DM Mono', monospace", color: "#888888", fontSize: "1vw" }}>02</div>
          <div style={{ fontSize: "1.4vw", fontWeight: 600, color: "#1C2541" }}>Blur</div>
          <div style={{ fontSize: "1.2vw", color: "#555555", lineHeight: 1.5 }}>
            Row-striped box kernel convolution. Each worker runs a full k×k kernel pass on its assigned rows. Strip boundaries include overlap rows.
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "10vw 18vw 1fr",
            gap: "0 3vw",
            padding: "2vh 0",
            borderBottom: "0.1vh solid #E0E0E0",
            alignItems: "center",
          }}
        >
          <div style={{ fontFamily: "'DM Mono', monospace", color: "#888888", fontSize: "1vw" }}>03</div>
          <div style={{ fontSize: "1.4vw", fontWeight: 600, color: "#1C2541" }}>Edge Detection</div>
          <div style={{ fontSize: "1.2vw", color: "#555555", lineHeight: 1.5 }}>
            Shared grayscale pre-pass, then Sobel convolution row-striped across workers. Each thread computes gradient magnitude sqrt(Gx²+Gy²) for its rows.
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "10vw 18vw 1fr",
            gap: "0 3vw",
            padding: "2vh 0",
            borderBottom: "0.1vh solid #E0E0E0",
            alignItems: "center",
          }}
        >
          <div style={{ fontFamily: "'DM Mono', monospace", color: "#888888", fontSize: "1vw" }}>04</div>
          <div style={{ fontSize: "1.4vw", fontWeight: 600, color: "#1C2541" }}>Threshold</div>
          <div style={{ fontSize: "1.2vw", color: "#555555", lineHeight: 1.5 }}>
            Byte-range split, independent binary classification per pixel. Fully embarrassingly parallel — zero inter-worker communication.
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "10vw 18vw 1fr",
            gap: "0 3vw",
            padding: "2vh 0",
            alignItems: "center",
          }}
        >
          <div style={{ fontFamily: "'DM Mono', monospace", color: "#888888", fontSize: "1vw" }}>05</div>
          <div style={{ fontSize: "1.4vw", fontWeight: 600, color: "#1C2541" }}>Resize</div>
          <div style={{ fontSize: "1.2vw", color: "#555555", lineHeight: 1.5 }}>
            Delegated to sharp/libvips. Lanczos resampling is parallelized internally using SIMD (liborc) across available CPU cores.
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
        <span>07</span>
      </div>
    </div>
  );
}
