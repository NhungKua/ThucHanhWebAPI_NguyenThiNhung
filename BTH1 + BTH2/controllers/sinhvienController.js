import { sinhvienRepo } from "../repositories/sinhvien.js";

// Lấy tất cả
export const getAllSV = async (req, res) => {
  const data = await sinhvienRepo.getAll();
  res.json(data);
};

// Theo địa chỉ
export const getSV_ByDiaChi = async (req, res) => {
  const { diachi } = req.params;
  const data = await sinhvienRepo.getByDiaChi(diachi);
  res.json(data);
};

// Theo tên
export const getSV_ByTen = async (req, res) => {
  const { tensv } = req.params;
  const data = await sinhvienRepo.getByTenSV(tensv);
  res.json(data);
};

// Sinh viên >=20 tuổi
export const getSV_Tuoi20 = async (req, res) => {
  const data = await sinhvienRepo.getSV_Tuoi20();
  res.json(data);
};

// Thêm sinh viên
export const postSV = async (req, res) => {
  const sv = req.body;
  const ok = await sinhvienRepo.addSV(sv);
  res.json({ success: ok });
};

// Cập nhật sinh viên
export const putSV = async (req, res) => {
  const sv = req.body;
  const ok = await sinhvienRepo.updateSV(sv);
  res.json({ success: ok });
};

// Xóa
export const deleteSV = async (req, res) => {
  const { id } = req.params;
  const ok = await sinhvienRepo.deleteSV(id);
  res.json({ success: ok });
};
