import { phongbanRepository } from "../repositories/phongban.repository.js";
import { PhongBanDTO } from "../dtos/phongban/phongban.dto.js";

export const phongbanService = {
  getAll: async () => {
    const list = await phongbanRepository.getAll();
    return list.map(item => new PhongBanDTO(item));
  }
};