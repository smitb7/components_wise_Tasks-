import Log from "../models/Log.js";

export const getLogs = async (
  req,
  res
) => {
  try {
    const logs = await Log.find()
      .sort({
        createdAt: -1,
      });

    res.json(logs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};