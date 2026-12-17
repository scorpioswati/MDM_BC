const fs = require("fs");
const path = require("path");
// PROJECT PATH

const SOURCE_FOLDER =
    String.raw`C:\Users\Swati Parmar\Express_Project`;
// PROJECT BACKUP LOCATION
const BACKUP_FOLDER =
    String.raw`C:\Users\Swati Parmar\Express_project_backup`;
// CREATE PROJECT BACKUP
function createBackup() {
    try {
        const now = new Date();
        const day = String(now.getDate()).padStart(2, "0");
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const year = now.getFullYear();
        const backupFolderName =
            `${day}-${month}-${year}_Express_Project_Backup`;
        const destination = path.join(
            BACKUP_FOLDER,
            backupFolderName
        );
        // Create backup directory
        fs.mkdirSync(destination, {
            recursive: true
        });
        // Copy complete project
        fs.cpSync(
            SOURCE_FOLDER,
            destination,
            {
                recursive: true
            }
        );
        console.log("");
        console.log("========================================");
        console.log("PROJECT BACKUP COMPLETED SUCCESSFULLY");
        console.log("========================================");
        console.log(`Backup Location: ${destination}`);
        console.log("========================================");
    } catch (error) {
        console.error("");
        console.error("========================================");
        console.error("PROJECT BACKUP FAILED");
        console.error("========================================");
        console.error(error.message);
        console.error("========================================");
        process.exitCode = 1;
    }
}
// Run backup
createBackup();