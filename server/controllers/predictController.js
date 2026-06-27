import { spawn } from "child_process";
import Prediction from "../models/Prediction.js";

export const predictMovie = async (req, res) => {
  try {

    const {
      movieName,
      genre,
      budget,
      marketing,
    } = req.body;
    

    const python = spawn("python", [
      "ml/predict.py",
      budget,
      marketing,
    ]);

    let output = "";

    python.stdout.on("data", (data) => {
      output += data.toString();
    });

    python.on("close", async () => {
      try {
        const [result, probability] = output.trim().split(",");

        // Save prediction to MongoDB
        const newPrediction = new Prediction({
          userId: req.user._id,
          
          movieName,
          
          genre,
          
          budget,
          
          marketing,
          
          result,
          probability,

        });

        await newPrediction.save();

        res.json({
          result,
          probability,
        });

      } catch (err) {
        console.log(err);

        res.status(500).json({
          message: "Saving Error",
        });
      }
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Prediction Error",
    });
  }
};