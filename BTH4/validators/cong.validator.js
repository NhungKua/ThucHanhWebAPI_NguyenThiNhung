import { z } from "zod";

export const createCongSchema = z.object({
    MANV: z.string({ required_error: "MANV is required" }).max(10),
    MACT: z.string({ required_error: "MACT is required" }).max(10),
    SLNGAYCONG: z.coerce.number().int().nonnegative(),
});

export function validateCreateCong(data) {
    return createCongSchema.parse(data);
}