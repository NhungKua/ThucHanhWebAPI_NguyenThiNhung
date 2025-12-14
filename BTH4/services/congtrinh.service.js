import { congtrinhRepository } from "../repositories/congtrinh.repository.js";
import { CongTrinhDTO } from "../dtos/congtrinh/congtrinh.dto.js";

export const congtrinhService = {
  getAll: async () => {
    const list = await congtrinhRepository.getAll();
    return list.map(item => new CongTrinhDTO(item));
  }
};