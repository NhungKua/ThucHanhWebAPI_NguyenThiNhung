import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const hanghoaRepository = {
  getAll: async () => {
    logger.info("Repository: Fetching all hanghoas");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM HangHoa");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  getByMaLoai: async (MaLoai) => {
    logger.info(`Repository: Fetching hanghoa with MaLoai ${MaLoai}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM HangHoa WHERE MaLoai = ?", [MaLoai]);
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getByMaLoai failed for MaLoai ${MaLoai}`, err);
      throw err;
    }
  },
  getByTenLoai: async (TenLoai) => {
    logger.info(`Repository: Fetching hanghoa with TenLoai ${TenLoai}`);
    try {
      const db = await pool;
      const [rows] = await db.query(`SELECT * FROM HangHoa 
        INNER JOIN LoaiHang ON HangHoa.MaLoai = LoaiHang.MaLoai WHERE TenLoai = ?`, [TenLoai]);
      return rows;
    } catch (err) {
      logger.error(`Repository Error: getByTenLoai failed for TenLoai ${TenLoai}`, err);
      throw err;
    }
  },
  // [MỚI] Lấy hàng sắp hết
  getSapHet: async () => {
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM HangHoa WHERE SoLuongCon < 5");
      return rows;
    } catch (err) { throw err; }
  },
  // [MỚI] Lấy hàng trong khoảng giá hiện tại
  getByPriceRange: async (min, max) => {
    try {
      const db = await pool;
      // Join với GiaBan để lọc
      const query = `
        SELECT h.*, g.Gia 
        FROM HangHoa h 
        JOIN GiaBan g ON h.MaHang = g.MaHang 
        WHERE (CURDATE() BETWEEN g.NgayBD AND g.NgayKT) 
        AND g.Gia >= ? AND g.Gia <= ?`;
      const [rows] = await db.query(query, [min, max]);
      return rows;
    } catch (err) { throw err; }
  },

  // [MỚI] Lấy chi tiết hàng hóa kèm giá hiện tại
  getDetailWithPrice: async (MaHang) => {
    try {
      const db = await pool;
      const query = `
        SELECT h.*, g.Gia, g.DVTinh
        FROM HangHoa h 
        LEFT JOIN GiaBan g ON h.MaHang = g.MaHang AND (CURDATE() BETWEEN g.NgayBD AND g.NgayKT)
        WHERE h.MaHang = ?`;
      const [rows] = await db.query(query, [MaHang]);
      return rows[0];
    } catch (err) { throw err; }
  },

  // [MỚI] CRUD
  create: async (data) => {
    const db = await pool;
    await db.query("INSERT INTO HangHoa SET ?", data);
    return data;
  },

  update: async (MaHang, data) => {
    const db = await pool;
    await db.query("UPDATE HangHoa SET ? WHERE MaHang = ?", [data, MaHang]);
    return { MaHang, ...data };
  },

  delete: async (MaHang) => {
    const db = await pool;
    await db.query("DELETE FROM GiaBan WHERE MaHang = ?", [MaHang]); // Xóa giá trước
    const [result] = await db.query("DELETE FROM HangHoa WHERE MaHang = ?", [MaHang]);
    return result.affectedRows > 0;
  }
};
