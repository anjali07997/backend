import * as mongoose from "mongoose";
import Helper from "./Helper";

export const calculateEarnings = async ({ interval, year, userId }) => {
  const startOfYear = new Date(`${year}-01-01`);
  const endOfYear = new Date(`${year + 1}-01-01`);

  const filter: any = {
    created_at: {
      $gte: startOfYear,
      $lt: endOfYear,
    },
  };

  if (userId) {
    filter.vendorId = new mongoose.Types.ObjectId(userId);
  }

  const pipeline = [
    {
      $match: filter,
    },
    {
      $group: {
        _id: {
          $switch: {
            branches: [
              {
                case: { $eq: [interval, "monthly"] },
                then: {
                  $dateToString: {
                    format: "%m",
                    date: "$created_at",
                  },
                },
              },
              {
                case: { $eq: [interval, "weekly"] },
                then: {
                  $dateToString: {
                    format: "%U",
                    date: "$created_at",
                  },
                },
              },
              {
                case: { $eq: [interval, "quarterly"] },
                then: {
                  $concat: [
                    // { $toString: { $year: "$created_at" } },
                    // "-",
                    {
                      $cond: [
                        { $lte: [{ $month: "$created_at" }, 3] },
                        "Q1",
                        {
                          $cond: [
                            { $lte: [{ $month: "$created_at" }, 6] },
                            "Q2",
                            {
                              $cond: [
                                { $lte: [{ $month: "$created_at" }, 9] },
                                "Q3",
                                "Q4",
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              },
              {
                case: { $eq: [interval, "yearly"] },
                then: {
                  $dateToString: {
                    format: "%Y", // Year in four digits (e.g., 2024)
                    date: "$created_at",
                  },
                },
              },
            ],
            default: null,
          },
        },
        // total_amount: { $sum: "$count" }
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        interval: "$_id",
        count: 1,
      },
    },
    {
      $sort: {
        "interval.year": 1,
        "interval.month": 1,
        "interval.week": 1,
        "interval.quarter": 1,
      },
    },
  ];

  

  return {
    
  };
};
