import { danhmucRepository } from "../repositories/danhmuc.repository.js";
import { DanhMucDTO} from "../dtos/danhmuc/danhmuc.dto.js";
import { logger } from "../config/logger.js";

export const danhmucService = {
  getAlldanhmucs: async () => {
    logger.info("Service: Getting all danhmucs");
    const danhmucs = await danhmucRepository.getAll();
    return danhmucs.map((u) => new DanhMucDTO(u));
  },
};
