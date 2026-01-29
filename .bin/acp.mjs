import { execSync } from "node:child_process";

function errorLog(err) {
  console.log("\x1B[31m%s\x1b[0m", `> ${err}`);
}
function infoLog(info) {
  console.log("\x1B[36m%s\x1b[0m", `> ${info}`);
}

const GIT_A_CMD = "git add .";
const GIT_C_CMD = "git commit -m feat";
const GIT_P_CMD = "git push";

execSync(GIT_A_CMD, { stdio: "inherit" });

try {
  execSync(GIT_C_CMD, { stdio: "inherit" });
} catch (error) {
  errorLog(error);
}

try {
  execSync(GIT_P_CMD, { stdio: "inherit" });
} catch (error) {
  errorLog(error);
}
