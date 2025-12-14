import { z } from "zod";

export const createNhanVienSchema = z.object({
  MANV: z.string({ required_error: "MANV is required" }).max(10),
  HOTEN: z.string({ required_error: "HOTEN is required" }).max(100),
  NGAYSINH: z.coerce.date(), // Chuyển chuỗi date thành object Date
  PHAI: z.string().max(10),
  DIACHI: z.string().max(200),
  MAPB: z.string().max(10),
});

export const updateNhanVienSchema = z.object({
    HOTEN: z.string().max(100).optional(),
    NGAYSINH: z.coerce.date().optional(),
    PHAI: z.string().max(10).optional(),
    DIACHI: z.string().max(200).optional(),
    MAPB: z.string().max(10).optional(),
});

export function validateCreateNhanVien(data) {
  return createNhanVienSchema.parse(data);
}

export function validateUpdateNhanVien(data) {
  return updateNhanVienSchema.parse(data);
}