import Prediction from "../models/Prediction.js";

export const getStats = async (req, res) => {
  try {
    const total = await Prediction.countDocuments();

    const hits = await Prediction.countDocuments({ result: "Hit" });
    const flops = await Prediction.countDocuments({ result: "Flop" });

    const successRate = total === 0 ? 0 : ((hits / total) * 100).toFixed(2);

    res.json({
      total,
      hits,
      flops,
      successRate,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching stats" });
  }
};