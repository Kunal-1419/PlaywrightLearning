// Environment Config Loader
import dotenv from 'dotenv';

dotenv.config();

export const ENV = {
  baseURL: process.env.BASE_URL!,
  agreementsLoginUrl: `${process.env.BASE_URL}${process.env.AGREEMENTS_LOGIN_PATH}?language=${process.env.LANGUAGE}`,
};
