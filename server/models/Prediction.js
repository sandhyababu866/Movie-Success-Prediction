import mongoose from "mongoose";

const predictionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  movieName: String,

  genre: String,

  budget: Number,

  marketing: Number,

  probability: Number,

  result: String,

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model(
  "Prediction",
  predictionSchema
);