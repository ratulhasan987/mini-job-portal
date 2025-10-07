import AsyncStorage from '@react-native-async-storage/async-storage';

const SAVED_JOBS_KEY = '@saved_jobs';

export interface SavedJob {
  id: number;
  title: string;
  brand: string;
  price: number;
  category?: string;
  description?: string;
  rating?: number;
  stock?: number;
  raw?: any;
}

// Save a job
export const saveJob = async (job: SavedJob): Promise<boolean> => {
  try {
    const existing = await getSavedJobs();
    const alreadyExists = existing.find(j => j.id === job.id);

    if (alreadyExists) {
      console.log('Job already saved');
      return false; // Already saved
    }

    const updated = [...existing, job];
    await AsyncStorage.setItem(SAVED_JOBS_KEY, JSON.stringify(updated));
    console.log('Job saved successfully:', job.title);
    return true;
  } catch (error) {
    console.error('Error saving job:', error);
    return false;
  }
};

// Get all saved jobs
export const getSavedJobs = async (): Promise<SavedJob[]> => {
  try {
    const data = await AsyncStorage.getItem(SAVED_JOBS_KEY);
    const jobs = data ? JSON.parse(data) : [];
    console.log('Retrieved saved jobs:', jobs.length);
    return jobs;
  } catch (error) {
    console.error('Error getting saved jobs:', error);
    return [];
  }
};

// Remove a job
export const removeJob = async (id: number): Promise<void> => {
  try {
    const existing = await getSavedJobs();
    const filtered = existing.filter(j => j.id !== id);
    await AsyncStorage.setItem(SAVED_JOBS_KEY, JSON.stringify(filtered));
    console.log('Job removed successfully');
  } catch (error) {
    console.error('Error removing job:', error);
  }
};

// Check if a job is saved
export const isJobSaved = async (id: number): Promise<boolean> => {
  try {
    const jobs = await getSavedJobs();
    return jobs.some(j => j.id === id);
  } catch (error) {
    console.error('Error checking saved job:', error);
    return false;
  }
};

// Clear all saved jobs (for testing)
export const clearAllSavedJobs = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(SAVED_JOBS_KEY);
    console.log('All saved jobs cleared');
  } catch (error) {
    console.error('Error clearing saved jobs:', error);
  }
};

// import * as SQLite from 'expo-sqlite';

// let db: SQLite.WebSQLDatabase | null = null;

// export const getDB = () => {
//   if (!db) {
//     if (!SQLite.openDatabase) {
//       throw new Error('SQLite is not available. Run this on Android or iOS.');
//     }
//     db = SQLite.openDatabase('jobs.db');
//   }
//   return db;
// };

// export const createTable = () => {
//   const database = getDB();
//   database.transaction(tx => {
//     tx.executeSql(
//       `CREATE TABLE IF NOT EXISTS jobs (
//         id TEXT PRIMARY KEY,
//         title TEXT,
//         brand TEXT,
//         price REAL,
//         raw TEXT
//       );`
//     );
//   });
// };

// export const saveJob = async (job: any) => {
//   const database = getDB();
//   database.transaction(tx => {
//     tx.executeSql(
//       `INSERT OR REPLACE INTO jobs (id, title, brand, price, raw) VALUES (?, ?, ?, ?, ?);`,
//       [job.id.toString(), job.title, job.brand, job.price, JSON.stringify(job)]
//     );
//   });
// };

// export const getSavedJobs = async (): Promise<any[]> => {
//   return new Promise(resolve => {
//     const database = getDB();
//     database.transaction(tx => {
//       tx.executeSql(
//         'SELECT * FROM jobs;',
//         [],
//         (_, { rows }) => resolve(rows._array),
//         (_, error) => {
//           console.error(error);
//           return true;
//         }
//       );
//     });
//   });
// };

// export const removeJob = async (id: string) => {
//   const database = getDB();
//   database.transaction(tx => {
//     tx.executeSql('DELETE FROM jobs WHERE id = ?;', [id]);
//   });
// };
