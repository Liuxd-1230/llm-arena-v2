import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data_storage');
const DATA_FILE = path.join(DATA_DIR, 'state.json');
const BACKUP_DIR = path.join(DATA_DIR, 'backups');

export function readState(): any {
  if (!fs.existsSync(DATA_FILE)) return null;
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
}

export function writeState(data: any): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });

  // Backup existing file
  if (fs.existsSync(DATA_FILE)) {
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupFile = path.join(BACKUP_DIR, `state_${timestamp}.json`);
    fs.copyFileSync(DATA_FILE, backupFile);

    // Keep only 5 most recent backups
    const backups = fs.readdirSync(BACKUP_DIR)
      .filter(f => f.startsWith('state_'))
      .sort()
      .reverse();
    for (const old of backups.slice(5)) {
      fs.unlinkSync(path.join(BACKUP_DIR, old));
    }
  }

  // Atomic write
  const tmp = DATA_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
  fs.renameSync(tmp, DATA_FILE);
}
