import { nhanvienRepository } from "../repositories/nhanvien.repository.js";
import { NhanVienDTO } from "../dtos/nhanvien/nhanvien.dto.js";
import { logger } from "../config/logger.js";

export const nhanvienService = {
  getAll: async () => {
    const list = await nhanvienRepository.getAll();
    return list.map(item => new NhanVienDTO(item));
  },

  getById: async (manv) => {
    const item = await nhanvienRepository.getById(manv);
    if (!item) throw new Error("NhanVien not found");
    return new NhanVienDTO(item);
  },

  getByPhongBan: async (mapb) => {
    const list = await nhanvienRepository.getByPhongBan(mapb);
    return list.map(item => new NhanVienDTO(item));
  },

  create: async (dto) => {
    const created = await nhanvienRepository.create(dto);
    return new NhanVienDTO(created);
  },

  update: async (manv, dto) => {
    const existing = await nhanvienRepository.getById(manv);
    if (!existing) throw new Error("NhanVien not found");
    
    // Merge data cũ và mới để update (nếu cần xử lý logic partial update sâu hơn)
    const updatedData = { ...existing, ...dto };
    const updated = await nhanvienRepository.update(manv, updatedData);
    return new NhanVienDTO(updated);
  },

  delete: async (manv) => {
    const existing = await nhanvienRepository.getById(manv);
    if (!existing) throw new Error("NhanVien not found");
    await nhanvienRepository.delete(manv);
    return { message: "NhanVien deleted successfully" };
  }
};