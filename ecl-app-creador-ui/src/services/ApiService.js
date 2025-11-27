import axios from 'axios';
import { API_BASE_URL } from '../constants/config.js';
import logger from '../utils/logger.js';

export class ApiService {
  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL
    });
  }

  async get(endpoint, config = {}) {
    try {
      const response = await this.api.get(endpoint, config);
      return response.data;
    } catch (error) {
      logger.error(`Error fetching data from ${endpoint}:`, error);
      throw error;
    }
  }

  async post(endpoint, data, config = {}) {
    try {
      const response = await this.api.post(endpoint, data, config);
      return response.data;
    } catch (error) {
      logger.error(`Error posting data to ${endpoint}:`, error);
      throw error;
    }
  }

  async put(endpoint, data, config = {}) {
    try {
      const response = await this.api.put(endpoint, data, config);
      return response.data;
    } catch (error) {
      logger.error(`Error updating data at ${endpoint}:`, error);
      throw error;
    }
  }

  async delete(endpoint, config = {}) {
    try {
      const response = await this.api.delete(endpoint, config);
      return response.data;
    } catch (error) {
      logger.error(`Error deleting data at ${endpoint}:`, error);
      throw error;
    }
  }
}
