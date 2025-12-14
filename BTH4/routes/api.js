import { Router } from "express";
import { sanphamController } from "../controllers/sanpham.controller.js";
import { danhmucController } from "../controllers/danhmuc.controller.js";
import { nhanvienController } from "../controllers/nhanvien.controller.js";
import { phongbanController } from "../controllers/phongban.controller.js";
import { congtrinhController } from "../controllers/congtrinh.controller.js";
import { congController } from "../controllers/cong.controller.js";

const router = Router();


router.get("/thongke/sanpham-danhmuc", sanphamController.getStats);

router.get("/sanphams/timkiem", sanphamController.search);

router.get("/sanphams", sanphamController.getAll);

router.get("/sanphams/:ma", sanphamController.getById);

router.post("/sanphams", sanphamController.create);

router.put("/sanphams/:Ma", sanphamController.update);

router.delete("/sanphams/:Ma", sanphamController.delete);

router.get("/danhmucs", danhmucController.getAll);

router.get("/danhmucs/:maDanhMuc/sanpham", sanphamController.getByDanhMuc);
// ---------------- API NHÂN VIÊN (1-5) ----------------
router.get("/nhanvien", nhanvienController.getAll);           // 1. Lấy DS NV
router.get("/nhanvien/:manv", nhanvienController.getById);    // 2. Chi tiết NV
router.post("/nhanvien", nhanvienController.create);          // 3. Thêm NV
router.put("/nhanvien/:manv", nhanvienController.update);     // 4. Sửa NV
router.delete("/nhanvien/:manv", nhanvienController.delete);  // 5. Xóa NV

// ---------------- API PHÒNG BAN (6-7) ----------------
router.get("/phongban", phongbanController.getAll);                      // 6. Lấy DS PB
router.get("/phongban/:mapb/nhanvien", nhanvienController.getByPhongBan);// 7. Lấy NV theo PB

// ---------------- API CÔNG TRÌNH (8) ----------------
router.get("/congtrinh", congtrinhController.getAll);         // 8. Lấy DS Công trình

// ---------------- API CÔNG & THỐNG KÊ (9-10) ----------------
router.post("/cong", congController.assign);                             // 9. Phân công
router.get("/thongke/nhanvien/:manv/ngaycong", congController.getStats); // 10. Thống kê

export default router;