// Environment Config Loader
import dotenv from 'dotenv';

dotenv.config();

export const ENV = {
  logLevel: (process.env.LOG_LEVEL ?? 'INFO').toUpperCase(),
  agreementsLoginUrl: `${process.env.NAR_US_AGREE_BASE_URL}${process.env.RECRUITER}`,
  streetLine1: `${process.env.STREET}`,
  city: `${process.env.CITY}`,
  state: `${process.env.STATE}`,
  zipCode: `${process.env.POSTALCODE}`
};
