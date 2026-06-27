import { spawn } from "child_process";

export const runMLModel = (budget, marketing) => {
  return new Promise((resolve, reject) => {
    const process = spawn("python", ["ml/predict.py", budget, marketing]);

    let output = "";

    process.stdout.on("data", (data) => {
      output += data.toString();
    });

    process.stderr.on("data", (data) => {
      console.error("PYTHON ERROR:", data.toString());
    });

    process.on("close", () => {
      const [result, probability] = output.trim().split(",");

      if (!result) {
        return reject("ML Output Error");
      }

      resolve({
        result,
        probability,
      });
    });
  });
};