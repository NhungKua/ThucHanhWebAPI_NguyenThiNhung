import { pool } from "../services/mysql.js";

export const employeeRepo = {
  getEmployees: async () => {
    const db = await pool;
    const [results] = await db.query("SELECT * FROM NHANVIEN");
    return results;
  },

  // 1) Get by Tên nhân viên
  getNhanVien_TenNV: async (tenNV) => {
    const db = await pool;
    const [rows] = await db.query(
      "SELECT * FROM NHANVIEN WHERE TenNV LIKE ?",
      [`%${tenNV}%`]
    );
    return rows;
  },

  // 2) Get by Tên NV + SĐT
  getNhanVien_TenNV_SDT: async (tenNV, sdt) => {
    const db = await pool;
    const [rows] = await db.query(
      "SELECT * FROM NHANVIEN WHERE TenNV LIKE ? AND SDT = ?",
      [`%${tenNV}%`, sdt]
    );
    return rows;
  },

  // 3) Get by Tên NV + Giới tính + SĐT
  getNhanVien_TenNV_GT_SDT: async (tenNV, gt, sdt) => {
    const db = await pool;
    const [rows] = await db.query(
      "SELECT * FROM NHANVIEN WHERE TenNV LIKE ? AND GioiTinh = ? AND SDT = ?",
      [`%${tenNV}%`, gt, sdt]
    );
    return rows;
  },

  // 4) PUT - Update nhân viên
  updateNhanVien: async (nv) => {
    try {
      const db = await pool;

      // Kiểm tra nhân viên có tồn tại không
      const [check] = await db.query(
        "SELECT * FROM NHANVIEN WHERE maNV = ?",
        [nv.maNV]
      );

      if (check.length === 0) return false;

      // Update dữ liệu
      const sql = `
        UPDATE NHANVIEN SET 
          TenNV = ?, 
          GioiTinh = ?, 
          NgaySinh = ?, 
          email = ?, 
          SDT = ?
        WHERE maNV = ?
      `;

      const values = [
        nv.TenNV,
        nv.GioiTinh,
        nv.NgaySinh,
        nv.email,
        nv.SDT,
        nv.maNV,
      ];

      await db.query(sql, values);
      return true;

    } catch (err) {
      console.error("Lỗi update nhân viên:", err);
      return false;
    }
  },
};

