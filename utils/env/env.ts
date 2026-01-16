// Environment Config Loader
import dotenv from 'dotenv';

dotenv.config();

export const ENV = {
  logLevel: (process.env.LOG_LEVEL ?? 'INFO').toUpperCase(),
  baseURL: process.env.BASE_URL!,
  agreementsLoginUrl: `${process.env.BASE_URL}${process.env.AGREEMENTS_LOGIN_PATH}?language=${process.env.LANGUAGE}`,
};
