import { z } from "zod";

export const updateSanPhamSchema = z.object({
  Ten: z.string({ required_error: "Ten is required" }).max(255),
  DonGia: z.coerce.number().int().positive({
    message: "DonGia must be a positive integer",
  }),
  MaDanhMuc: z.number({ required_error: "MaDanhMuc is required" }),
});

export function validateUpdateSanPham(data) {
  return updateSanPhamSchema.parse(data);
}
