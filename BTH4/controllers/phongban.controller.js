import { phongbanService } from "../services/phongban.service.js";
import { logger } from "../config/logger.js";

export const phongbanController = {
  getAll: async (req, res) => {
    try {
        const list = await phongbanService.getAll();
        res.json(list);
    } catch (err) {
        logger.error(err);
        res.status(500).json({ message: err.message });
    }
  }
};