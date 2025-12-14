import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const congtrinhRepository = {
  getAll: async () => {
    logger.info("Repository: Fetching all congtrinhs");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM Congtrinh");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll congtrinh failed", err);
      throw err;
    }
  }
};