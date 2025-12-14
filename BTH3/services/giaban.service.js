import { giabanRepository } from "../repositories/giaban.repository.js";

export const giabanService = {
  getCurrentPrice: async (MaHang) => {
    return await giabanRepository.getCurrentPrice(MaHang);
  },
  getHistory: async (MaHang) => {
    return await giabanRepository.getAllHistory(MaHang);
  },
  create: async (data) => {
    return await giabanRepository.create(data);
  },
  update: async (MaGB, data) => {
    return await giabanRepository.update(MaGB, data);
  },
  delete: async (MaGB) => {
    return await giabanRepository.delete(MaGB);
  }
};