import { z } from "zod";

export const createGiaBanSchema = z.object({
  MaGB: z.number().int(),
  MaHang: z.number().int(),
  Gia: z.number(),
  DVTinh: z.string(),
  NgayBD: z.string().datetime({ offset: true }).or(z.string()), // Chấp nhận chuỗi ngày
  NgayKT: z.string().datetime({ offset: true }).or(z.string())
});

export function validateCreateGiaBan(data) {
  return createGiaBanSchema.parse(data);
}