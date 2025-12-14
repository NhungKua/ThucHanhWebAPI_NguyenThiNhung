import { sanphamService } from "../services/sanpham.service.js";
import { CreateSanPhamDTO } from "../dtos/sanpham/create-sanpham.dto.js";
import { UpdateSanPhamDTO } from "../dtos/sanpham/update-sanpham.dto.js";

import { validateCreateSanPham } from "../validators/sanphams/create-sanpham.validator.js";
import { validateUpdateSanPham } from "../validators/sanphams/update-sanpham.validator.js";


import { logger } from "../config/logger.js";

export const sanphamController = {
  getAll: async (req, res) => {
    try {
      const { page, size, sort } = req.query;

      // Nếu có tham số page hoặc size => Gọi phân trang (Yêu cầu 9)
      if (page || size) {
        logger.info(`Controller: GET /sanpham (Pagination)`);
        const sanphams = await sanphamService.getPaginatedSanPhams(page, size, sort);
        return res.json(sanphams);
      }

      // Nếu không => Gọi lấy tất cả (Yêu cầu 1)
      logger.info("Controller: GET /sanpham (All)");
      const sanphams = await sanphamService.getAllsanphams();
      res.json(sanphams);
    } catch (err) {
      logger.error("Controller Error: getAll failed", err);
      res.status(500).json({ message: err.message });
    }
  },
  getById: async (req, res) => {
    try {
      logger.info("Controller: GET /sanphams/:ma");
      const ma = req.params.ma;
      const sp = await sanphamService.getSanphamById(ma);
      res.json(sp);
    } catch (err) {
      logger.error("Controller Error: getById failed", err);
      res.status(404).json({ message: err.message });
    }
  },
  getByDanhMuc: async (req, res) => {
    try {
      const ma = req.params.maDanhMuc;
  
      const list = await sanphamService.getSanphamByDanhMuc(ma);
      res.json(list);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },
  create: async (req, res) => {
      try {
        logger.info("Controller: POST /sanphams");
  
        // VALIDATE INPUT
        const validData = validateCreateSanPham(req.body);
  
        // CREATE DTO
        const dto = new CreateSanPhamDTO(validData);
  
        const sanpham = await sanphamService.createSanPham(dto);
        res.status(201).json(sanpham);
      } catch (err) {
        logger.error("Controller Error: create failed", err);
        res.status(400).json({ message: err.message });
      }
    },
  
    update: async (req, res) => {
      const Ma = +req.params.Ma;
      logger.info(`Controller: PUT /sanphams/${Ma}`);
  
      try {
        // VALIDATE INPUT
        const validData = validateUpdateSanPham(req.body);
  
        // CREATE DTO
        const dto = new UpdateSanPhamDTO(validData);
  
        const sanpham = await sanphamService.updateSanPham(Ma, dto);
        res.json(sanpham);
      } catch (err) {
        logger.error(`Controller Error: update failed (${Ma})`, err);
        res.status(400).json({ message: err.message });
      }
    },
  
    delete: async (req, res) => {
      const Ma = +req.params.Ma;
      logger.info(`Controller: DELETE /sanphams/${Ma}`);
  
      try {
        const result = await sanphamService.deleteSanPham(Ma);
        res.json(result);
      } catch (err) {
        logger.error(`Controller Error: delete failed (${Ma})`, err);
        res.status(404).json({ message: err.message });
      }
    },
    search: async (req, res) => {
    try {
      const { ten } = req.query; // ?ten=keyword
      logger.info(`Controller: GET /sanpham/timkiem?ten=${ten}`);
      const sanphams = await sanphamService.searchSanPhams(ten);
      res.json(sanphams);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },
  getStats: async (req, res) => {
    try {
      logger.info("Controller: GET /thongke/sanpham-danhmuc");
      const stats = await sanphamService.getStats();
      res.json(stats);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },
};
