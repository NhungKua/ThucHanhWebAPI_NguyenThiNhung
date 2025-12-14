import { giabanService } from "../services/giaban.service.js";
import { validateCreateGiaBan } from "../validators/giaban/create-giaban.validator.js";

export const giabanController = {
  // Lấy giá hiện tại
  getCurrent: async (req, res) => {
    try {
      const MaHang = +req.params.MaHang;
      const data = await giabanService.getCurrentPrice(MaHang);
      res.json(data);
    } catch (err) { res.status(500).json({ message: err.message }); }
  },

  // Lấy lịch sử giá
  getHistory: async (req, res) => {
    try {
      const MaHang = +req.params.MaHang;
      const data = await giabanService.getHistory(MaHang);
      res.json(data);
    } catch (err) { res.status(500).json({ message: err.message }); }
  },

  // Thêm giá
  create: async (req, res) => {
    try {
      const validated = validateCreateGiaBan(req.body);
      const data = await giabanService.create(validated);
      res.status(201).json(data);
    } catch (err) { res.status(400).json({ message: err.message }); }
  },

  // Sửa giá
  update: async (req, res) => {
    try {
      const MaGB = +req.params.MaGB;
      const data = await giabanService.update(MaGB, req.body);
      res.json(data);
    } catch (err) { res.status(500).json({ message: err.message }); }
  },

  // Xóa giá
  delete: async (req, res) => {
    try {
      const MaGB = +req.params.MaGB;
      await giabanService.delete(MaGB);
      res.json({ message: "Deleted price" });
    } catch (err) { res.status(500).json({ message: err.message }); }
  }
};