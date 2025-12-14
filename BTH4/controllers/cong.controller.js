import { congService } from "../services/cong.service.js";
import { validateCreateCong } from "../validators/cong.validator.js";
import { logger } from "../config/logger.js";

export const congController = {

  assign: async (req, res) => {
    try {
        const validData = validateCreateCong(req.body);
        const newItem = await congService.assign(validData);
        res.status(201).json(newItem);
    } catch (err) {
        logger.error(err);
        res.status(400).json({ message: err.message });
    }
  },


  getStats: async (req, res) => {
      try {
          const result = await congService.getStats(req.params.manv);
          res.json(result);
      } catch (err) {
          res.status(500).json({ message: err.message });
      }
  }
};