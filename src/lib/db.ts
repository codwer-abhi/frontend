import fs from 'fs';
import path from 'path';
import { AppUser } from '@/types/index';

const dbPath = path.resolve(process.cwd(), 'db.json');

function readDB(): AppUser[] {
  try {
    const data = fs.readFileSync(dbPath, 'utf-8');
    return JSON.parse(data) as AppUser[];
  } catch {
    // If the file doesn't exist, return an empty array
    return [];
  }
}

function writeDB(data: AppUser[]): void {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf-8');
}

export { readDB, writeDB }; 