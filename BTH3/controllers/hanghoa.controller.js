import { hanghoaService } from "../services/hanghoa.service.js";
import { validateCreateHangHoa } from "../validators/hanghoa/create-hanghoa.validator.js";
import { validateUpdateHangHoa } from "../validators/hanghoa/update-hanghoa.validator.js";
import { logger } from "../config/logger.js";

export const hanghoaController = {
  getAll: async (req, res) => {
    try {
      logger.info("Controller: GET /hanghoas");
      const hanghoa = await hanghoaService.getAllhanghoas();
      res.json(hanghoa);
    } catch (err) {
      logger.error("Controller Error: getAll failed", err);
      res.status(500).json({ message: err.message });
    }
  },

  getByMaLoai: async (req, res) => {
    const MaLoai = +req.params.MaLoai;
    logger.info(`Controller: GET /hanghoas/ma-loai/${MaLoai}`);

    try {
      const hanghoa = await hanghoaService.gethanghoaByMaLoai(MaLoai);
      res.json(hanghoa);
    } catch (err) {
      logger.error(`Controller Error: getByMaLoai failed (${MaLoai})`, err);
      res.status(404).json({ message: err.message });
    }
  },
  getByTenLoai: async (req, res) => {
    const TenLoai = req.params.TenLoai;
    logger.info(`Controller: GET /hanghoas/ten-loai/${TenLoai}`);

    try {
      const hanghoa = await hanghoaService.gethanghoaByTenLoai(TenLoai);
      res.json(hanghoa);
    } catch (err) {
      logger.error(`Controller Error: getByTenLoai failed (${TenLoai})`, err);
      res.status(404).json({ message: err.message });
    }
  },
  getSapHet: async (req, res) => {
    try {
      const result = await hanghoaService.getSapHet();
      res.json(result);
    } catch (err) { res.status(500).json({ message: err.message }); }
  },
  getByPriceRange: async (req, res) => {
    try {
      const { min, max } = req.query;
      const result = await hanghoaService.getByPriceRange(min, max);
      res.json(result);
    } catch (err) { res.status(500).json({ message: err.message }); }
  },
  getDetailWithPrice: async (req, res) => {
    try {
      const MaHang = +req.params.MaHang;
      const result = await hanghoaService.getDetailWithPrice(MaHang);
      if(!result) return res.status(404).json({message: "Not found"});
      res.json(result);
    } catch (err) { res.status(500).json({ message: err.message }); }
  },
  create: async (req, res) => {
    try {
      const validatedData = validateCreateHangHoa(req.body); 
      const result = await hanghoaService.create(validatedData);
      res.status(201).json(result);
    } catch (err) { res.status(400).json({ message: err.message || err }); }
  },

  update: async (req, res) => {
    try {
      const MaHang = +req.params.MaHang;
      const validatedData = validateUpdateHangHoa(req.body);
      const result = await hanghoaService.update(MaHang, validatedData);
      res.json(result);
    } catch (err) { res.status(400).json({ message: err.message || err }); }
  },

  delete: async (req, res) => {
    try {
      const MaHang = +req.params.MaHang;
      await hanghoaService.delete(MaHang);
      res.json({ message: "Deleted successfully" });
    } catch (err) { res.status(500).json({ message: err.message }); }
  }
};
