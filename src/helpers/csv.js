import { createObjectCsvWriter } from "csv-writer";

/**
 * Génère un fichier CSV à partir de la liste de campagnes.
 * @param {Array} campaigns - Données des campagnes
 * @param {string} outputPath - Chemin local du fichier à générer
 * @returns {Promise<string>} Chemin du CSV généré
 */
export async function generateCSV(campaigns, outputPath) {
  const csvWriter = createObjectCsvWriter({
    path: outputPath,
    header: [
      { id: "campaignId", title: "campaignId" },
      { id: "campaignName", title: "campaignName" },
      { id: "sendDate", title: "sendDate" },
      { id: "emailsSent", title: "emailsSent" },
      { id: "totalOpens", title: "totalOpens" },
      { id: "totalClicks", title: "totalClicks" },
      { id: "totalBounces", title: "totalBounces" },
      { id: "totalUnsubscribes", title: "totalUnsubscribes" },
    ],
  });

  await csvWriter.writeRecords(campaigns);

  return outputPath;
}
