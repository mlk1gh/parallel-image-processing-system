export default function Slide01Title() {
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
          height: "35vh",
          backgroundColor: "#1C2541",
          color: "#FFFFFF",
          padding: "5vh 8vw",
          boxSizing: "border-box",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              fontSize: "1vw",
              fontWeight: 500,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              opacity: 0.75,
              fontFamily: "'DM Mono', monospace",
            }}
          >
            Computer Science Dept.
          </div>
          <div
            style={{
              fontSize: "1vw",
              fontWeight: 400,
              letterSpacing: "0.05em",
              opacity: 0.65,
              fontFamily: "'DM Mono', monospace",
            }}
          >
            April 2026
          </div>
        </div>

        <h1
          style={{
            fontSize: "4.5vw",
            fontWeight: 700,
            margin: 0,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            maxWidth: "75vw",
          }}
        >
          Parallel Image Processing System
        </h1>

        <div
          style={{
            position: "absolute",
            bottom: "-4vw",
            right: "8vw",
            width: "8vw",
            height: "8vw",
            borderRadius: "50%",
            border: "0.2vw solid #1C2541",
            backgroundColor: "#FFFFFF",
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "6.5vw",
              height: "6.5vw",
              borderRadius: "50%",
              border: "0.1vw solid #1C2541",
              opacity: 0.5,
            }}
          />
        </div>
      </div>

      <div
        style={{
          flex: 1,
          padding: "7vh 8vw 5vh",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <p
          style={{
            fontSize: "1.8vw",
            fontWeight: 400,
            color: "#555555",
            margin: 0,
            maxWidth: "60vw",
            lineHeight: 1.55,
          }}
        >
          Exploring data-parallel decomposition with Node.js Worker Threads and SharedArrayBuffer
        </p>

        <div
          style={{
            marginTop: "auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "3.5vh 6vw",
            fontFamily: "'DM Mono', monospace",
            fontSize: "1vw",
            maxWidth: "55vw",
            borderTop: "0.1vh solid #E0E0E0",
            paddingTop: "3.5vh",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8vh" }}>
            <span style={{ color: "#888888", fontSize: "0.85vw", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Prepared for:
            </span>
            <span style={{ fontWeight: 500, fontFamily: "'Inter', sans-serif", fontSize: "1.1vw" }}>
              Computer Science Dept.
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8vh" }}>
            <span style={{ color: "#888888", fontSize: "0.85vw", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Date:
            </span>
            <span style={{ fontWeight: 500, fontFamily: "'Inter', sans-serif", fontSize: "1.1vw" }}>
              April 2026
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8vh" }}>
            <span style={{ color: "#888888", fontSize: "0.85vw", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Topic:
            </span>
            <span style={{ fontWeight: 600, color: "#1C2541", fontFamily: "'Inter', sans-serif", fontSize: "1.1vw" }}>
              Parallel Computing
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8vh" }}>
            <span style={{ color: "#888888", fontSize: "0.85vw", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Stack:
            </span>
            <span style={{ fontWeight: 500, fontFamily: "'Inter', sans-serif", fontSize: "1.1vw" }}>
              Node.js · React · sharp
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
