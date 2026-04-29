export default function Slide09Architecture() {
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
          System Architecture
        </h2>
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "1vw", opacity: 0.8 }}>
          08 / 10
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
        <div style={{ flex: "0 0 48vw", display: "flex", flexDirection: "column", gap: "0" }}>
          <div
            style={{
              backgroundColor: "#1C2541",
              color: "#FFFFFF",
              padding: "2vh 2.5vw",
              borderRadius: "0.5vw 0.5vw 0 0",
              display: "flex",
              alignItems: "center",
              gap: "1.5vw",
            }}
          >
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.9vw", color: "rgba(255,255,255,0.5)", textTransform: "uppercase" }}>Client</div>
            <div style={{ fontSize: "1.35vw", fontWeight: 600 }}>React + Vite Web App</div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              padding: "0.8vh 0",
              borderLeft: "0.1vh solid #E0E0E0",
              borderRight: "0.1vh solid #E0E0E0",
              color: "#888888",
              fontSize: "1.5vw",
            }}
          >
            ↓ POST /api/process (base64 image, 50 MB limit)
          </div>

          <div
            style={{
              backgroundColor: "#2D3E5C",
              color: "#FFFFFF",
              padding: "2vh 2.5vw",
              display: "flex",
              alignItems: "center",
              gap: "1.5vw",
            }}
          >
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.9vw", color: "rgba(255,255,255,0.5)", textTransform: "uppercase" }}>API</div>
            <div style={{ fontSize: "1.35vw", fontWeight: 600 }}>Express Server — /api/process</div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              padding: "0.8vh 0",
              borderLeft: "0.1vh solid #E0E0E0",
              borderRight: "0.1vh solid #E0E0E0",
              color: "#888888",
              fontSize: "1.5vw",
            }}
          >
            ↓ sharp decodes → raw RGBA Uint8ClampedArray
          </div>

          <div
            style={{
              display: "flex",
              gap: "0",
              border: "0.1vh solid #E0E0E0",
            }}
          >
            <div
              style={{
                flex: 1,
                backgroundColor: "#F5F7FA",
                padding: "2vh 2vw",
                borderRight: "0.1vh solid #E0E0E0",
              }}
            >
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.85vw", color: "#888888", textTransform: "uppercase", marginBottom: "0.8vh" }}>
                Sequential Pass
              </div>
              <div style={{ fontSize: "1.2vw", color: "#1C2541", fontWeight: 500 }}>Single-threaded loop</div>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "1vw", color: "#888888", marginTop: "0.5vh" }}>T_seq measured</div>
            </div>
            <div
              style={{
                flex: 1,
                backgroundColor: "#EEF1F7",
                padding: "2vh 2vw",
              }}
            >
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.85vw", color: "#888888", textTransform: "uppercase", marginBottom: "0.8vh" }}>
                Parallel Pass
              </div>
              <div style={{ fontSize: "1.2vw", color: "#1C2541", fontWeight: 500 }}>4 Worker Threads</div>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "1vw", color: "#888888", marginTop: "0.5vh" }}>T_par measured</div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              padding: "0.8vh 0",
              borderLeft: "0.1vh solid #E0E0E0",
              borderRight: "0.1vh solid #E0E0E0",
              color: "#888888",
              fontSize: "1.5vw",
            }}
          >
            ↓ sharp re-encodes result to PNG
          </div>

          <div
            style={{
              backgroundColor: "#3E5270",
              color: "#FFFFFF",
              padding: "2vh 2.5vw",
              borderRadius: "0 0 0.5vw 0.5vw",
              display: "flex",
              alignItems: "center",
              gap: "1.5vw",
            }}
          >
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.9vw", color: "rgba(255,255,255,0.5)", textTransform: "uppercase" }}>Response</div>
            <div style={{ fontSize: "1.35vw", fontWeight: 600 }}>base64 PNG + timings + speedup</div>
          </div>
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "2.5vh", paddingTop: "1vh" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "2vh" }}>
            <div
              style={{
                backgroundColor: "#F5F7FA",
                padding: "2.5vh 2vw",
                borderRadius: "0.5vw",
                borderLeft: "0.4vw solid #1C2541",
              }}
            >
              <div style={{ fontFamily: "'DM Mono', monospace", color: "#888888", fontSize: "0.85vw", textTransform: "uppercase", marginBottom: "0.8vh" }}>
                sharp / libvips
              </div>
              <p style={{ fontSize: "1.2vw", lineHeight: 1.5, color: "#333333", margin: 0 }}>
                Handles image I/O (decode to raw buffer, re-encode to PNG). Chosen for its zero-copy raw buffer API which feeds directly into SharedArrayBuffer.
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
              <div style={{ fontFamily: "'DM Mono', monospace", color: "#888888", fontSize: "0.85vw", textTransform: "uppercase", marginBottom: "0.8vh" }}>
                Both Passes, Every Request
              </div>
              <p style={{ fontSize: "1.2vw", lineHeight: 1.5, color: "#333333", margin: 0 }}>
                Sequential and parallel runs execute on each request so the client always receives a head-to-head comparison with real timing data.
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
        <span>09</span>
      </div>
    </div>
  );
}
