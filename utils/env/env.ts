// Environment Config Loader
import dotenv from 'dotenv';

dotenv.config();

export const ENV = {
  logLevel: (process.env.LOG_LEVEL ?? 'INFO').toUpperCase(),
  logToFile: process.env.LOG_TO_FILE === 'true',
  agreementsLoginUrl: `${process.env.NAR_US_AGREE_BASE_URL}${process.env.RECRUITER}`,
};
