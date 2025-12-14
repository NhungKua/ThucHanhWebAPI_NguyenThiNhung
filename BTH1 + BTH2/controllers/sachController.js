import { sachRepo } from "../repositories/sach.js";

export const getAllSach = async (req, res) => {
  const data = await sachRepo.getAll();
  res.json(data);
};

export const getSachByTen = async (req, res) => {
  const { tensach } = req.params;
  const data = await sachRepo.getByTenSach(tensach);
  res.json(data);
};

export const getSachByTacgia = async (req, res) => {
  const { tacgia } = req.params;
  const data = await sachRepo.getByTacGia(tacgia);
  res.json(data);
};

export const getSachByNXB = async (req, res) => {
  const { nxb } = req.params;
  const data = await sachRepo.getByNXB(nxb);
  res.json(data);
};

export const getSachMoi = async (req, res) => {
  const data = await sachRepo.getSachMoi();
  res.json(data);
};

export const postSach = async (req, res) => {
  const sach = req.body;
  const ok = await sachRepo.addSach(sach);
  res.json({ success: ok });
};

export const putSach = async (req, res) => {
  const sach = req.body;
  const ok = await sachRepo.updateSach(sach);
  res.json({ success: ok });
};

export const deleteSach = async (req, res) => {
  const { id } = req.params;
  const ok = await sachRepo.deleteSach(id);
  res.json({ success: ok });
};
