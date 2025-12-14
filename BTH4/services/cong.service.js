import { congRepository } from "../repositories/cong.repository.js";
import { CongDTO } from "../dtos/cong/cong.dto.js";

export const congService = {
  assign: async (dto) => {
    const created = await congRepository.create(dto);
    return new CongDTO(created);
  },

  getStats: async (manv) => {
    const stats = await congRepository.getThongKeNgayCong(manv);
    return stats;
  }
};