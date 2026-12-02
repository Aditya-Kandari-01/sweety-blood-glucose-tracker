import { apiRequest } from "./api";

export const getReadings = async (date) => {
  const query = date ? `?date=${date}` : "";
  return apiRequest(`/api/readings${query}`);
};

export const createReading = async (readingData) => {
  return apiRequest("/api/readings", {
    method: "POST",
    body: JSON.stringify(readingData),
  });
};

export const updateReading = async (id, readingData) => {
  return apiRequest(`/api/readings/${id}`, {
    method: "PUT",
    body: JSON.stringify(readingData),
  });
};

export const deleteReading = async (id) => {
  return apiRequest(`/api/readings/${id}`, {
    method: "DELETE",
  });
};
