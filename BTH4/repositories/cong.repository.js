import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const congRepository = {
  create: async (data) => {
    logger.info(`Repository: Assigning Cong for ${data.MANV} on ${data.MACT}`);
    try {
      const db = await pool;
      await db.query(
        "INSERT INTO Cong (MANV, MACT, SLNGAYCONG) VALUES (?, ?, ?)",
        [data.MANV, data.MACT, data.SLNGAYCONG]
      );
      return data;
    } catch (err) {
      logger.error("Repository Error: create cong failed", err);
      throw err;
    }
  },

  getThongKeNgayCong: async (manv) => {
    logger.info(`Repository: Stats NgayCong for ${manv}`);
    try {
        const db = await pool;
        const [rows] = await db.query(
            "SELECT MANV, SUM(SLNGAYCONG) as TongNgayCong FROM Cong WHERE MANV = ? GROUP BY MANV", 
            [manv]
        );
        return rows[0] || { MANV: manv, TongNgayCong: 0 };
    } catch (err) {
        logger.error("Repository Error: getThongKe failed", err);
        throw err;
    }
  }
};