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
const cron = require("node-cron");
const axios_1 = require("axios");
const emailData_1 = require("../models/emailData");
const SECURITY_ALERTS_BASE_URL = "https://myqrteam.com/api/security-alerts";
const SECURITY_ALERTS_TOKEN = "1284xCwz398u6ftHd7HKac8v42gy0G";
function fetchSecurityAlertsFromApiAndSave() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            let page = 1;
            let lastPage = 1;
            let createdCount = 0;
            console.log("[Cron API] Syncing security alerts from API (full scan from page 1)...");
            // Always fetch all pages from 1 to last_page; dedupe by id
            while (page <= lastPage) {
                const url = `${SECURITY_ALERTS_BASE_URL}?token=${SECURITY_ALERTS_TOKEN}&page=${page}`;
                const { data } = yield axios_1.default.get(url);
                const pageMeta = data.data;
                const items = (pageMeta === null || pageMeta === void 0 ? void 0 : pageMeta.data) || [];
                lastPage = (pageMeta === null || pageMeta === void 0 ? void 0 : pageMeta.last_page) || lastPage;
                if (!items.length)
                    break;
                for (const item of items) {
                    const createdAt = new Date(item.created_at);
                    const locationStr = item.location || "";
                    let latitude;
                    let longitude;
                    const parts = locationStr.split(",");
                    if (parts.length === 2) {
                        const lat = parseFloat(parts[0]);
                        const lng = parseFloat(parts[1]);
                        if (!isNaN(lat) && !isNaN(lng)) {
                            latitude = lat;
                            longitude = lng;
                        }
                    }
                    const emailMessageId = `api-${item.id}`;
                    const existing = yield emailData_1.default.findOne({ emailMessageId });
                    if (existing) {
                        continue;
                    }
                    const imageUrl = item.selfie
                        ? `https://myqrteam.com/storage//app/public/${item.selfie}`
                        : undefined;
                    yield emailData_1.default.create({
                        name: item.name && item.name.trim() ? item.name : undefined,
                        mobileNumber: item.mobile,
                        location: locationStr || undefined,
                        email: undefined,
                        latitude,
                        longitude,
                        mailReceivedAt: createdAt,
                        emailMessageId,
                        imageUrl,
                    });
                    createdCount++;
                }
                page += 1;
            }
            console.log("[Cron API] Security alerts sync completed. New records:", createdCount);
        }
        catch (err) {
            console.log("[Cron API] Error while syncing security alerts:", (err === null || err === void 0 ? void 0 : err.message) || err);
        }
    });
}
function startCrons() {
    cron.schedule("*/1 * * * *", () => {
        fetchSecurityAlertsFromApiAndSave();
    });
    console.log("Cron started: Security alerts sync every 1 minute from API");
}
exports.default = startCrons;
