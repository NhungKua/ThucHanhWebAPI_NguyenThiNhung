import { z } from "zod";

export const createHangHoaSchema = z.object({
  MaHang: z.number({ required_error: "MaHang is required" }).int(),
  MaLoai: z.number().int(),
  TenHang: z.string({ required_error: "TenHang is required" }).max(100),
  SoLuong: z.number().int().min(0),
  SoLuongCon: z.number().int().min(0)
});
export function validateCreateHangHoa(data) { return createHangHoaSchema.parse(data); }