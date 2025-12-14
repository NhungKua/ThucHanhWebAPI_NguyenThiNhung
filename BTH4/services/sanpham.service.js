import { sanphamRepository } from "../repositories/sanpham.repository.js";
import { SanPhamDTO } from "../dtos/sanpham/sanpham.dto.js";
import { logger } from "../config/logger.js";

export const sanphamService = {
  getAllsanphams: async () => {
    logger.info("Service: Getting all sanphams");
    const sanphams = await sanphamRepository.getAll();
    return sanphams.map((u) => new SanPhamDTO(u));
  },
  getSanphamById: async (ma) => {
    logger.info("Service: Getting sanpham by id");
    const sp = await sanphamRepository.getById(ma);
  
    if (!sp) throw new Error("SanPham not found");
  
    return new SanPhamDTO(sp);
  },
  getSanphamByDanhMuc: async (maDanhMuc) => {
    const list = await sanphamRepository.getByDanhMuc(maDanhMuc);
    return list.map((x) => new SanPhamDTO(x));
  },
  createSanPham: async (dto) => {
      logger.info(`Service: Creating new sanpham ${dto.Ma}`);
      const created = await sanphamRepository.create(dto);
      return new SanPhamDTO(created);
    },
  
    updateSanPham: async (Ma, dto) => {
      logger.info(`Service: Updating sanpham ${Ma}`);
  
      const existing = await sanphamRepository.getById(Ma);
      if (!existing) {
        logger.warn(`Service Warning: Cannot update. sanpham ${Ma} not found`);
        throw new Error("Sanpham not found");
      }
  
      const updated = await sanphamRepository.update(Ma, dto);
      return new SanPhamDTO(updated);
    },
  
    deleteSanPham: async (Ma) => {
      logger.info(`Service: Deleting Sanpham ${Ma}`);
  
      const existing = await sanphamRepository.getById(Ma);
      if (!existing) {
        logger.warn(`Service Warning: Cannot delete. Sanpham ${Ma} not found`);
        throw new Error("Sanpham not found");
      }
  
      await sanphamRepository.delete(Ma);
      return { message: "Sanpham deleted successfully" };
    },
    searchSanPhams: async (keyword) => {
      logger.info(`Service: Searching ${keyword}`);
      const rows = await sanphamRepository.searchByName(keyword);
      return rows.map(r => new SanPhamDTO(r));
    },

    getPaginatedSanPhams: async (page, size, sort) => {
      logger.info(`Service: Pagination p:${page} s:${size} sort:${sort}`);
      
      const p = page ? parseInt(page) : 1;
      const s = size ? parseInt(size) : 10;
      const offset = (p - 1) * s;
  
      let sortField = 'Ma';
      let sortType = 'ASC';
      
      if (sort) {
        const parts = sort.split(','); 
        if (parts[0] === 'donGia') sortField = 'DonGia'; 
        if (parts[1]) sortType = parts[1].toUpperCase(); 
      }
  
      const rows = await sanphamRepository.getPaginated(s, offset, sortField, sortType);
      return rows.map(r => new SanPhamDTO(r));
    },
  
    getStats: async () => {
      logger.info("Service: Getting Stats");
      return await sanphamRepository.getStats();
    }
};
