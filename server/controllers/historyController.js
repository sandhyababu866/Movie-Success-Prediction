import Prediction from "../models/Prediction.js";

// GET HISTORY
export const getHistory = async (req, res) => {
  try {

    const data = await Prediction.find({
      userId: req.user._id,
    }).sort({
      createdAt: -1,
    });

    res.json(data);

  } catch {

    res.status(500).json({
      message: "Error fetching history",
    });

  }
};

// DELETE HISTORY
export const deleteHistory = async (req, res) => {
  try {

    await Prediction.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Prediction deleted",
    });

  } catch (err) {

    res.status(500).json({
      message: "Delete failed",
    });

  }
};