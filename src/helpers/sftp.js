import Client from "ssh2-sftp-client";
import dotenv from "dotenv";
import path from "path";

dotenv.config();

/**
 * Upload d’un fichier local vers le serveur SFTP.
 * @param {string} localPath - Chemin du fichier local à envoyer
 */
export async function uploadToSFTP(localPath) {
  const sftp = new Client();
  const { SFTP_HOST, SFTP_PORT, SFTP_USER, SFTP_PASSWORD, SFTP_PATH } = process.env;

  try {
    await sftp.connect({
      host: SFTP_HOST,
      port: Number(SFTP_PORT),
      username: SFTP_USER,
      password: SFTP_PASSWORD,
    });

    console.log("Connected successfully to SFTP server");

    const fileName = path.basename(localPath);
    const remoteDir = SFTP_PATH.endsWith("/") ? SFTP_PATH : `${SFTP_PATH}/`;
    const remotePath = `${remoteDir}${fileName}`;

    console.log(`Uploading ${fileName} to ${remotePath} ...`);
    await sftp.put(localPath, remotePath);

    console.log(`File '${fileName}' uploaded successfully to ${remotePath}`);
  } catch (error) {
    console.error("Error uploading file to SFTP:", error.message);
  } finally {
    await sftp.end();
    console.log("SFTP connection closed.");
  }
}
