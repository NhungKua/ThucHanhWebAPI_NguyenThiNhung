import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const nhanvienRepository = {
  // 1. Lấy danh sách nhân viên (kèm phòng ban)
  getAll: async () => {
    logger.info("Repository: Fetching all nhanviens");
    try {
      const db = await pool;
      const [rows] = await db.query(`
        SELECT NV.*, PB.TENPB 
        FROM Nhanvien NV 
        LEFT JOIN Phongban PB ON NV.MAPB = PB.MAPB
      `);
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  // 2. Lấy chi tiết nhân viên
  getById: async (manv) => {
    logger.info(`Repository: Fetching nhanvien ${manv}`);
    try {
      const db = await pool;
      const [rows] = await db.query(`
        SELECT NV.*, PB.TENPB 
        FROM Nhanvien NV 
        LEFT JOIN Phongban PB ON NV.MAPB = PB.MAPB
        WHERE NV.MANV = ?`, [manv]);
      return rows[0];
    } catch (err) {
      logger.error("Repository Error: getById failed", err);
      throw err;
    }
  },

  // 7. Lấy nhân viên theo phòng ban
  getByPhongBan: async (mapb) => {
    logger.info(`Repository: Fetching nhanvien by PB ${mapb}`);
    try {
        const db = await pool;
        const [rows] = await db.query(`
            SELECT NV.*, PB.TENPB 
            FROM Nhanvien NV 
            JOIN Phongban PB ON NV.MAPB = PB.MAPB
            WHERE NV.MAPB = ?`, [mapb]);
        return rows;
    } catch (err) {
        logger.error("Repository Error: getByPhongBan failed", err);
        throw err;
    }
  },

  // 3. Thêm nhân viên
  create: async (data) => {
    logger.info(`Repository: Creating Nhanvien ${data.MANV}`);
    try {
      const db = await pool;
      await db.query(
        "INSERT INTO Nhanvien (MANV, HOTEN, NGAYSINH, PHAI, DIACHI, MAPB) VALUES (?, ?, ?, ?, ?, ?)",
        [data.MANV, data.HOTEN, data.NGAYSINH, data.PHAI, data.DIACHI, data.MAPB]
      );
      return data;
    } catch (err) {
      logger.error("Repository Error: create failed", err);
      throw err;
    }
  },

  // 4. Cập nhật nhân viên
  update: async (manv, data) => {
    logger.info(`Repository: Updating Nhanvien ${manv}`);
    try {
      const db = await pool;
      await db.query(
        "UPDATE Nhanvien SET HOTEN=?, NGAYSINH=?, PHAI=?, DIACHI=?, MAPB=? WHERE MANV=?",
        [data.HOTEN, data.NGAYSINH, data.PHAI, data.DIACHI, data.MAPB, manv]
      );
      return { MANV: manv, ...data };
    } catch (err) {
      logger.error("Repository Error: update failed", err);
      throw err;
    }
  },

  // 5. Xóa nhân viên
  delete: async (manv) => {
    logger.info(`Repository: Deleting Nhanvien ${manv}`);
    try {
      const db = await pool;
      await db.query("DELETE FROM Nhanvien WHERE MANV = ?", [manv]);
      return true;
    } catch (err) {
      logger.error("Repository Error: delete failed", err);
      throw err;
    }
  }
};