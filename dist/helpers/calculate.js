"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateEarnings = void 0;
const mongoose = require("mongoose");
const calculateEarnings = ({ interval, year, userId }) => __awaiter(void 0, void 0, void 0, function* () {
    const startOfYear = new Date(`${year}-01-01`);
    const endOfYear = new Date(`${year + 1}-01-01`);
    const filter = {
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
                                        format: "%Y",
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
    return {};
});
exports.calculateEarnings = calculateEarnings;
