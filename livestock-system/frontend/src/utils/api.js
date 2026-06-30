import axios from "axios";

const BASE = "http://localhost:8080/api";

export const api = {
  // Animals
  getAnimals: () => axios.get(`${BASE}/animals`),
  getAnimal: (id) => axios.get(`${BASE}/animals/${id}`),
  getAnimalsBySpecies: (species) => axios.get(`${BASE}/animals/species/${species}`),
  createAnimal: (data) => axios.post(`${BASE}/animals`, data),
  updateAnimal: (id, data) => axios.put(`${BASE}/animals/${id}`, data),
  deleteAnimal: (id) => axios.delete(`${BASE}/animals/${id}`),
  getDashboardStats: () => axios.get(`${BASE}/animals/stats/dashboard`),

  // Health Records
  getAllHealthRecords: () => axios.get(`${BASE}/health-records`),
  getHealthRecords: (animalId) => axios.get(`${BASE}/animals/${animalId}/health-records`),
  createHealthRecord: (animalId, data) => axios.post(`${BASE}/animals/${animalId}/health-records`, data),
  deleteHealthRecord: (id) => axios.delete(`${BASE}/health-records/${id}`),
  getUpcomingHealth: (days = 30) => axios.get(`${BASE}/health-records/upcoming?days=${days}`),
  getOverdueHealth: () => axios.get(`${BASE}/health-records/overdue`),

  // Feed Records
  getAllFeedRecords: () => axios.get(`${BASE}/feed-records`),
  getFeedRecords: (animalId) => axios.get(`${BASE}/animals/${animalId}/feed-records`),
  createFeedRecord: (animalId, data) => axios.post(`${BASE}/animals/${animalId}/feed-records`, data),
  deleteFeedRecord: (id) => axios.delete(`${BASE}/feed-records/${id}`),
  getFeedStats: () => axios.get(`${BASE}/feed-records/stats`),

  // Production Records
  getAllProductionRecords: () => axios.get(`${BASE}/production-records`),
  getProductionRecords: (animalId) => axios.get(`${BASE}/animals/${animalId}/production-records`),
  createProductionRecord: (animalId, data) => axios.post(`${BASE}/animals/${animalId}/production-records`, data),
  deleteProductionRecord: (id) => axios.delete(`${BASE}/production-records/${id}`),
  getProductionStats: () => axios.get(`${BASE}/production-records/stats`),
};
