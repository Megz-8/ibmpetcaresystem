// Auto-restart wrapper for appointment service
const { spawn } = require("child_process");

function start() {
  console.log("Starting appointment service...");
  const proc = spawn("node", ["server.js"], { stdio: "inherit", cwd: __dirname });
  proc.on("exit", (code) => {
    console.log(`Appointment service exited (code ${code}). Restarting in 2s...`);
    setTimeout(start, 2000);
  });
}

start();
