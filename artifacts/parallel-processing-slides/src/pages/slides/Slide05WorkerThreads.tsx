export default function Slide05WorkerThreads() {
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
          Spawning Worker Threads
        </h2>
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "1vw", opacity: 0.8 }}>
          04 / 10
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
            imageProcessing.ts — for loop + Promise.all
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
              <span style={{ color: "#93C5FD" }}>for </span>
              <span style={{ color: "#E2E8F0" }}>(</span>
              <span style={{ color: "#93C5FD" }}>let </span>
              <span style={{ color: "#E2E8F0" }}>i = 0; i {"<"} NUM_CORES; i++) {"{"}</span>
            </div>
            <div style={{ paddingLeft: "2vw" }}>
              <span style={{ color: "#93C5FD" }}>const </span>
              <span style={{ color: "#E2E8F0" }}>startRow = i * rowsPerWorker;</span>
            </div>
            <div style={{ paddingLeft: "2vw" }}>
              <span style={{ color: "#93C5FD" }}>const </span>
              <span style={{ color: "#E2E8F0" }}>endRow = </span>
              <span style={{ color: "#FCD34D" }}>Math</span>
              <span style={{ color: "#E2E8F0" }}>.</span>
              <span style={{ color: "#C4B5FD" }}>min</span>
              <span style={{ color: "#E2E8F0" }}>(height, startRow + rowsPerWorker);</span>
            </div>
            <div style={{ paddingLeft: "2vw" }}>
              <span style={{ color: "#E2E8F0" }}>workers.</span>
              <span style={{ color: "#C4B5FD" }}>push</span>
              <span style={{ color: "#E2E8F0" }}>(</span>
              <span style={{ color: "#93C5FD" }}>new </span>
              <span style={{ color: "#FCD34D" }}>Promise</span>
              <span style={{ color: "#E2E8F0" }}>((resolve, reject) ={">"} {"{"}</span>
            </div>
            <div style={{ paddingLeft: "4vw" }}>
              <span style={{ color: "#93C5FD" }}>const </span>
              <span style={{ color: "#E2E8F0" }}>worker = </span>
              <span style={{ color: "#93C5FD" }}>new </span>
              <span style={{ color: "#FCD34D" }}>Worker</span>
              <span style={{ color: "#E2E8F0" }}>(thisFile, {"{"}</span>
            </div>
            <div style={{ paddingLeft: "6vw" }}>
              <span style={{ color: "#E2E8F0" }}>workerData: {"{"} op, pixelData: sharedBuffer,</span>
            </div>
            <div style={{ paddingLeft: "7.5vw" }}>
              <span style={{ color: "#E2E8F0" }}>startRow, endRow, width, height {"}"}</span>
            </div>
            <div style={{ paddingLeft: "4vw" }}>
              <span style={{ color: "#E2E8F0" }}>{"}"});</span>
            </div>
            <div style={{ paddingLeft: "4vw" }}>
              <span style={{ color: "#E2E8F0" }}>worker.</span>
              <span style={{ color: "#C4B5FD" }}>on</span>
              <span style={{ color: "#E2E8F0" }}>(</span>
              <span style={{ color: "#FCA5A5" }}>'message'</span>
              <span style={{ color: "#E2E8F0" }}>, () ={">"} </span>
              <span style={{ color: "#C4B5FD" }}>resolve</span>
              <span style={{ color: "#E2E8F0" }}>());</span>
            </div>
            <div style={{ paddingLeft: "2vw" }}>
              <span style={{ color: "#E2E8F0" }}>{"})});"}</span>
            </div>
            <div>
              <span style={{ color: "#E2E8F0" }}>{"}"}</span>
            </div>
            <div style={{ marginTop: "1vh" }}>
              <span style={{ color: "#93C5FD" }}>await </span>
              <span style={{ color: "#FCD34D" }}>Promise</span>
              <span style={{ color: "#E2E8F0" }}>.</span>
              <span style={{ color: "#C4B5FD" }}>all</span>
              <span style={{ color: "#E2E8F0" }}>(workers); </span>
              <span style={{ color: "#6EE7B7" }}>{"// synchronize all threads"}</span>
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
              thisFile Pattern
            </div>
            <p style={{ fontSize: "1.2vw", lineHeight: 1.55, color: "#333333", margin: 0 }}>
              The worker script is the same file — isMainThread guards the entry point. No separate worker file needed.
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
              Promise.all
            </div>
            <p style={{ fontSize: "1.2vw", lineHeight: 1.55, color: "#333333", margin: 0 }}>
              All N workers launch simultaneously. Promise.all blocks until the last one completes — a barrier synchronization.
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
        <span>05</span>
      </div>
    </div>
  );
}
