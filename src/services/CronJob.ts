import * as cron from "node-cron";
import axios from "axios";
import EmailData from "../models/emailData";

const SECURITY_ALERTS_BASE_URL =
  "https://myqrteam.com/api/security-alerts";
const SECURITY_ALERTS_TOKEN =
  "1284xCwz398u6ftHd7HKac8v42gy0G";

interface SecurityAlertApiItem {
  id: number;
  user_id: string;
  cuid: string;
  name: string;
  mobile: string;
  location: string;
  selfie: string;
  created_at: string;
  updated_at: string;
}

interface SecurityAlertsApiEnvelope {
  status: number;
  message: string;
  data: {
    current_page: number;
    last_page: number;
    data: SecurityAlertApiItem[];
  };
}

async function fetchSecurityAlertsFromApiAndSave() {
  try {
    let page = 1;
    let lastPage = 1;
    let createdCount = 0;

    console.log("[Cron API] Syncing security alerts from API (full scan from page 1)...");

    // Always fetch all pages from 1 to last_page; dedupe by id
    while (page <= lastPage) {
      const url = `${SECURITY_ALERTS_BASE_URL}?token=${SECURITY_ALERTS_TOKEN}&page=${page}`;
      const { data } = await axios.get<SecurityAlertsApiEnvelope>(url);

      const pageMeta = data.data;
      const items = pageMeta?.data || [];
      lastPage = pageMeta?.last_page || lastPage;

      if (!items.length) break;

      for (const item of items) {
        const createdAt = new Date(item.created_at);

        const locationStr = item.location || "";
        let latitude: number | undefined;
        let longitude: number | undefined;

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

        const existing = await EmailData.findOne({ emailMessageId });
        if (existing) {
          continue;
        }

        const imageUrl = item.selfie
          ? `https://myqrteam.com/storage//app/public/${item.selfie}`
          : undefined;

        await EmailData.create({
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

    console.log(
      "[Cron API] Security alerts sync completed. New records:",
      createdCount
    );
  } catch (err) {
    console.log(
      "[Cron API] Error while syncing security alerts:",
      (err as Error)?.message || err
    );
  }
}

function startCrons() {
  cron.schedule("*/1 * * * *", () => {
    fetchSecurityAlertsFromApiAndSave();
  });
  console.log("Cron started: Security alerts sync every 1 minute from API");
}

export default startCrons;
