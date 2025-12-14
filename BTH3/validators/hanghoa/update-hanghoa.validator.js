import { z } from "zod";

export const updateHangHoaSchema = z.object({
  MaLoai: z.number().int().optional(),
  TenHang: z.string().max(100).optional(),
  SoLuong: z.number().int().min(0).optional(),
  SoLuongCon: z.number().int().min(0).optional()
});
export function validateUpdateHangHoa(data) { return updateHangHoaSchema.parse(data); }