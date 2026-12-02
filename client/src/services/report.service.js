import { apiRequest } from "./api";

export const getDailyReport = async (date) =>
  apiRequest(`/api/reports/daily?date=${date}`);

export const getMonthToDateReport = async (date) =>
  apiRequest(`/api/reports/month-to-date?date=${date}`);

export const getPreviousMonthReport = async (date) =>
  apiRequest(`/api/reports/monthly?date=${date}`);
