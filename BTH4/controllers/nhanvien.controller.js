import { nhanvienService } from "../services/nhanvien.service.js";
import { validateCreateNhanVien, validateUpdateNhanVien } from "../validators/nhanvien.validator.js";
import { logger } from "../config/logger.js";

export const nhanvienController = {
  getAll: async (req, res) => {
    try {
        const list = await nhanvienService.getAll();
        res.json(list);
    } catch (err) {
        logger.error(err);
        res.status(500).json({ message: err.message });
    }
  },

  getById: async (req, res) => {
    try {
        const item = await nhanvienService.getById(req.params.manv);
        res.json(item);
    } catch (err) {
        res.status(404).json({ message: err.message });
    }
  },

  create: async (req, res) => {
    try {
        const validData = validateCreateNhanVien(req.body);
        const newItem = await nhanvienService.create(validData);
        res.status(201).json(newItem);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
  },

  update: async (req, res) => {
    try {
        const validData = validateUpdateNhanVien(req.body);
        const updatedItem = await nhanvienService.update(req.params.manv, validData);
        res.json(updatedItem);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
  },

  delete: async (req, res) => {
    try {
        const result = await nhanvienService.delete(req.params.manv);
        res.json(result);
    } catch (err) {
        res.status(404).json({ message: err.message });
    }
  },
  
  // API 7: Lấy nhân viên theo phòng ban
  getByPhongBan: async (req, res) => {
      try {
          const list = await nhanvienService.getByPhongBan(req.params.mapb);
          res.json(list);
      } catch (err) {
          res.status(500).json({ message: err.message });
      }
  }
};