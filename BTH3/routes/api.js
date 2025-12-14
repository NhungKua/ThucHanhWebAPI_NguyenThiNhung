import { Router } from "express";
import { hanghoaController } from "../controllers/hanghoa.controller.js";
import { giabanController } from "../controllers/giaban.controller.js"; // Import mới

const router = Router();

// ----------------------- HANGHOAS -------------------------------------
// GET
router.get("/hanghoas", hanghoaController.getAll);
router.get("/hanghoas/sap-het", hanghoaController.getSapHet); // Để trước :MaHang để tránh nhầm route
router.get("/hanghoas/loc-gia", hanghoaController.getByPriceRange); // ?min=...&max=...
router.get("/hanghoas/ma-loai/:MaLoai", hanghoaController.getByMaLoai);
router.get("/hanghoas/ten-loai/:TenLoai", hanghoaController.getByTenLoai);
router.get("/hanghoas/:MaHang/chi-tiet", hanghoaController.getDetailWithPrice); // Hàng hóa + Giá hiện tại

// CRUD HangHoa
router.post("/hanghoas", hanghoaController.create);
router.put("/hanghoas/:MaHang", hanghoaController.update);
router.delete("/hanghoas/:MaHang", hanghoaController.delete);

// ----------------------- GIABAN (PRICES) ------------------------------
router.get("/giaban/hien-tai/:MaHang", giabanController.getCurrent);
router.get("/giaban/history/:MaHang", giabanController.getHistory);
router.post("/giaban", giabanController.create);
router.put("/giaban/:MaGB", giabanController.update);
router.delete("/giaban/:MaGB", giabanController.delete);

export default router;