import dayjs from "dayjs";
import path from "path";
import { fetchCampaigns } from "./helpers/api.js";
import { generateCSV } from "./helpers/csv.js";
import { uploadToSFTP } from "./helpers/sftp.js";

export async function generateBatchReport() {

  // Fetch campaigns from API
  const campaigns = await fetchCampaigns();
  if (!campaigns.length) {
    console.warn("No campaigns fetched.");
    return;
  }

  // Filter campaigns within the last 28 days before 15 Oct 2025
  const referenceDate = dayjs("2025-10-15");
  const limitDate = referenceDate.subtract(28, "day");

  const filtered = campaigns.filter((c) => {
    const sendDate = dayjs(c.ldate || c.sdate);
    return sendDate.isAfter(limitDate) && sendDate.isBefore(referenceDate);
  });

  // Format campaigns for CSV
  const records = filtered.map((c) => ({
    campaignId: c.id,
    campaignName: c.name || "N/A",
    sendDate: c.sdate || "",
    emailsSent: c.send_amt || 0,
    totalOpens: c.opens || 0,
    totalClicks: c.linkclicks || 0,
    totalBounces: c.hardbounces || 0,
    totalUnsubscribes: c.unsubscribes || 0,
  }));

  // Generate CSV file locally
  const localCSV = path.resolve("./campaign_report.csv");
  await generateCSV(records, localCSV);
  console.log(`CSV file generated at ${localCSV}`);

  // Upload to SFTP
  await uploadToSFTP(localCSV);

  console.log("Batch report generation completed successfully.");
}

// Run manually
if (process.argv[1].includes("report.js")) {
  generateBatchReport();
}
