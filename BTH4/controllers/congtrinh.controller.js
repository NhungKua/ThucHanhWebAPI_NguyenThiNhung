import { congtrinhService } from "../services/congtrinh.service.js";
import { logger } from "../config/logger.js";

export const congtrinhController = {
  getAll: async (req, res) => {
    try {
        const list = await congtrinhService.getAll();
        res.json(list);
    } catch (err) {
        logger.error(err);
        res.status(500).json({ message: err.message });
    }
  }
};