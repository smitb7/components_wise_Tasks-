import Order from "../models/Order.js";

export const getAnalytics = async (
  req,
  res
) => {
  try {
    const totalRevenue =
      await Order.aggregate([
        {
          $match: {
            status: "completed",
          },
        },
        {
          $group: {
            _id: null,
            revenue: {
              $sum: "$amount",
            },
          },
        },
      ]);

    const totalOrders =
      await Order.countDocuments();

    const completedPayments =
      await Order.countDocuments({
        status: "completed",
      });

    const failedPayments =
      await Order.countDocuments({
        status: "failed",
      });

    res.status(200).json({
      totalRevenue:
        totalRevenue[0]?.revenue || 0,
      totalOrders,
      completedPayments,
      failedPayments,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};