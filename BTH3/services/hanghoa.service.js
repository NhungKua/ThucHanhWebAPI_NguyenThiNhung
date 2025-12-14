import { hanghoaRepository } from "../repositories/hanghoa.repository.js";
import { HangHoaDTO } from "../dtos/hanghoas/hanghoa.dto.js";
import { logger } from "../config/logger.js";

export const hanghoaService = {
  getAllhanghoas: async () => {
    logger.info("Service: Getting all hanghoas");
    const hanghoas = await hanghoaRepository.getAll();
    return hanghoas.map((u) => new HangHoaDTO(u));
  },

  gethanghoaByMaLoai: async (MaLoai) => {
    logger.info(`Service: Getting hanghoa by MaLoai ${MaLoai}`);
    const hanghoa = await hanghoaRepository.getByMaLoai(MaLoai);

    if (!hanghoa) {
      logger.warn(`Service Warning: hanghoa ${MaLoai} not found`);
      throw new Error("hanghoa not found");
    }

    return new HangHoaDTO(hanghoa);
  },
  gethanghoaByTenLoai: async (TenLoai) => {
    logger.info(`Service: Getting hanghoa by TenLoai ${TenLoai}`);
    const hanghoa = await hanghoaRepository.getByTenLoai(TenLoai);

    if (!hanghoa) {
      logger.warn(`Service Warning: hanghoa ${TenLoai} not found`);
      throw new Error("hanghoa not found");
    }
    return hanghoa.map(hanghoa => new HangHoaDTO(hanghoa));
  },
  getSapHet: async () => {
    const rows = await hanghoaRepository.getSapHet();
    return rows.map(r => new HangHoaDTO(r));
  },

  getByPriceRange: async (min, max) => {
    // Hàm này trả về hàng hóa + giá, DTO cũ có thể thiếu trường Gia
    return await hanghoaRepository.getByPriceRange(min, max);
  },

  getDetailWithPrice: async (MaHang) => {
    return await hanghoaRepository.getDetailWithPrice(MaHang);
  },

  create: async (data) => {
    return await hanghoaRepository.create(data);
  },

  update: async (MaHang, data) => {
    return await hanghoaRepository.update(MaHang, data);
  },

  delete: async (MaHang) => {
    return await hanghoaRepository.delete(MaHang);
  }
};
