# 💡 SOLUTION — Belacom Technical Test

Ce script Node.js se connecte à l’API **ActiveCampaign (mock)**, récupère la liste des campagnes envoyées au cours des **28 derniers jours avant le 15 octobre 2025**, puis génère un **fichier CSV** contenant les statistiques principales.  
Enfin, le fichier est **envoyé sur un serveur SFTP** à l’emplacement défini dans les variables d’environnement.

---

## ⚙️ Installation

### 1. Cloner le projet

```bash
git clone https://github.com/<ton-utilisateur>/<nom-du-repo>.git
cd <nom-du-repo>

### 2. Installer les dépendances

    npm install

### 3. Créer un fichier .env à la racine du projet

    API_URL=http://localhost:3100/api/3/campaigns
    API_TOKEN=mock-api-token

    # Variables pour SFTP
    SFTP_HOST=localhost
    SFTP_USER=user
    SFTP_PASS=password
    SFTP_PATH=/

### 4. Lancer le serveur mock de l’API

    npm run mock:server

### 5. Exécuter ma solution

    npm run start

Vous verrez dans la console les logs du processus :

    CSV file generated at
    Connected successfully to SFTP server
    Uploading .....csv...
    File '.....csv' uploaded successfully
    SFTP connection closed.
    Batch report generation completed successfully.

Structure de ma solution

    helpers/
    ├── api.js      # Appel à l’API ActiveCampaign
    ├── csv.js      # Génération du fichier CSV
    └── sftp.js     # Connexion et upload sur SFTP
    report.js         # Script principal
    .env              # Exemple de configuration d'environnement

Points techniques ( Dependencies )

    axios pour les requête HTTP
    Utilisation de dayjs pour la gestion des dates
    csv-writer pour générer le fichier CSV
    ssh2-sftp-client pour la connexion SFTP
    Variables d’environnement avec dotenv
    Fichier .gitignore protège les infos sensibles (.env, node_modules)

## 🪪 License
MIT


