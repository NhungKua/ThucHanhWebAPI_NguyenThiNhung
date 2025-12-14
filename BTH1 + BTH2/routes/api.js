import express from "express";
import { getUsers } from "../controllers/userController.js";
import {
  getEmployees,
  getNhanVien_TenNV,
  getNhanVien_TenNV_SDT,
  getNhanVien_TenNV_GT_SDT,
  putNhanVien,
} from "../controllers/employeeController.js";

import {
  getAllSach,
  getSachByTen,
  getSachByTacgia,
  getSachByNXB,
  getSachMoi,
  postSach,
  putSach,
  deleteSach,
} from "../controllers/sachController.js";

import {
  getAllSV,
  getSV_ByDiaChi,
  getSV_ByTen,
  getSV_Tuoi20,
  postSV,
  putSV,
  deleteSV
} from "../controllers/sinhvienController.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json({ message: "Welcome to API route" });
});

// -----------------------users---------------------------
// Route: GET /api/users
router.get("/users/", getUsers);
// Route: GET /api/users/:id


// -----------------------employees---------------------------

router.get("/employees/", getEmployees);

// GET theo tên NV
router.get("/employees/name/:tenNV", getNhanVien_TenNV);

// GET theo tên NV + SĐT
router.get("/employees/name-phone/:tenNV/:sdt", getNhanVien_TenNV_SDT);

// GET theo tên NV + giới tính + SĐT
router.get("/employees/filter/:tenNV/:gt/:sdt", getNhanVien_TenNV_GT_SDT);

// PUT update
router.put("/employees/", putNhanVien);


// =================== SACH ======================

// Lấy tất cả
router.get("/sach", getAllSach);

// Tên sách chứa từ khóa
router.get("/sach/tensach/:tensach", getSachByTen);

// Theo tác giả
router.get("/sach/tacgia/:tacgia", getSachByTacgia);

// Theo nhà xuất bản
router.get("/sach/nxb/:nxb", getSachByNXB);

// Sách mới trong 5 năm
router.get("/sach/moi", getSachMoi);

// Thêm sách
router.post("/sach", postSach);

// Cập nhật
router.put("/sach", putSach);

// Xóa
router.delete("/sach/:id", deleteSach);
// ====================== SINH VIEN ==========================

// Lấy tất cả
router.get("/sinhvien", getAllSV);

// Lấy theo địa chỉ chứa từ khóa
router.get("/sinhvien/diachi/:diachi", getSV_ByDiaChi);

// Lấy theo tên chứa từ khóa
router.get("/sinhvien/tensv/:tensv", getSV_ByTen);

// Sinh viên >= 20 tuổi
router.get("/sinhvien/tuoi20", getSV_Tuoi20);

// Thêm sinh viên
router.post("/sinhvien", postSV);

// Cập nhật sinh viên
router.put("/sinhvien", putSV);

// Xóa sinh viên
router.delete("/sinhvien/:id", deleteSV);
// =================== ======================
export default router;
