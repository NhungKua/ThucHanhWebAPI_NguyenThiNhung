import { pool } from "../services/mysql.js";

export const sinhvienRepo = {
  // Lấy tất cả
  getAll: async () => {
    const db = await pool;
    const [rows] = await db.query("SELECT * FROM SINHVIEN");
    return rows;
  },

  // Lấy theo địa chỉ chứa từ khóa
  getByDiaChi: async (diachi) => {
    const db = await pool;
    const [rows] = await db.query(
      "SELECT * FROM SINHVIEN WHERE DiaChi LIKE ?",
      [`%${diachi}%`]
    );
    return rows;
  },

  // Lấy theo tên chứa từ khóa
  getByTenSV: async (tenSV) => {
    const db = await pool;
    const [rows] = await db.query(
      "SELECT * FROM SINHVIEN WHERE TenSV LIKE ?",
      [`%${tenSV}%`]
    );
    return rows;
  },

  // Lấy sinh viên trên 20 tuổi
  getSV_Tuoi20: async () => {
    const yearNow = new Date().getFullYear();
    const minYear = yearNow - 20;

    const db = await pool;
    const [rows] = await db.query(
      "SELECT * FROM SINHVIEN WHERE YEAR(NgaySinh) <= ?",
      [minYear]
    );
    return rows;
  },

  // Thêm sinh viên
  addSV: async (sv) => {
    const db = await pool;

    const sql = `
      INSERT INTO SINHVIEN (MaSV, TenSV, GioiTinh, DiaChi, NgaySinh)
      VALUES (?, ?, ?, ?, ?)
    `;

    await db.query(sql, [
      sv.MaSV,
      sv.TenSV,
      sv.GioiTinh,
      sv.DiaChi,
      sv.NgaySinh,
    ]);

    return true;
  },

  // Cập nhật
  updateSV: async (sv) => {
    const db = await pool;

    const sql = `
      UPDATE SINHVIEN SET
        TenSV = ?, 
        GioiTinh = ?, 
        DiaChi = ?, 
        NgaySinh = ?
      WHERE MaSV = ?
    `;

    const [result] = await db.query(sql, [
      sv.TenSV,
      sv.GioiTinh,
      sv.DiaChi,
      sv.NgaySinh,
      sv.MaSV,
    ]);

    return result.affectedRows > 0;
  },

  // Xóa sinh viên
  deleteSV: async (id) => {
    const db = await pool;
    const [result] = await db.query("DELETE FROM SINHVIEN WHERE MaSV = ?", [
      id,
    ]);

    return result.affectedRows > 0;
  },
};
