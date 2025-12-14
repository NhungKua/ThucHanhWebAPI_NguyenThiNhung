import { pool } from "../services/mysql.js";

export const sachRepo = {
  // Lấy tất cả sách
  getAll: async () => {
    const db = await pool;
    const [rows] = await db.query("SELECT * FROM SACH");
    return rows;
  },

  // Tìm theo tên sách chứa từ khóa
  getByTenSach: async (tenSach) => {
    const db = await pool;
    const [rows] = await db.query(
      "SELECT * FROM SACH WHERE TENSACH LIKE ?",
      [`%${tenSach}%`]
    );
    return rows;
  },

  // Tìm theo tên tác giả
  getByTacGia: async (tacgia) => {
    const db = await pool;
    const [rows] = await db.query(
      "SELECT * FROM SACH WHERE TACGIA = ?",
      [tacgia]
    );
    return rows;
  },

  // Tìm theo nhà xuất bản
  getByNXB: async (nxb) => {
    const db = await pool;
    const [rows] = await db.query(
      "SELECT * FROM SACH WHERE NHAXB = ?",
      [nxb]
    );
    return rows;
  },

  // Sách mới nhất trong 5 năm trở lại
  getSachMoi: async () => {
    const yearNow = new Date().getFullYear();
    const minYear = yearNow - 5;

    const db = await pool;
    const [rows] = await db.query(
      "SELECT * FROM SACH WHERE NAMXB >= ?",
      [minYear]
    );
    return rows;
  },

  // Thêm sách
  addSach: async (sach) => {
    const db = await pool;
    const sql = `
      INSERT INTO SACH (MASH, TENSACH, TACGIA, NHAXB, NAMXB)
      VALUES (?, ?, ?, ?, ?)
    `;
    await db.query(sql, [
      sach.MASH,
      sach.TENSACH,
      sach.TACGIA,
      sach.NHAXB,
      sach.NAMXB,
    ]);
    return true;
  },

  // Cập nhật sách
  updateSach: async (sach) => {
    const db = await pool;

    const sql = `
      UPDATE SACH SET 
        TENSACH = ?, 
        TACGIA = ?, 
        NHAXB = ?, 
        NAMXB = ?
      WHERE MASH = ?
    `;

    const [result] = await db.query(sql, [
      sach.TENSACH,
      sach.TACGIA,
      sach.NHAXB,
      sach.NAMXB,
      sach.MASH,
    ]);

    return result.affectedRows > 0;
  },

  // Xóa sách
  deleteSach: async (id) => {
    const db = await pool;
    const [result] = await db.query(
      "DELETE FROM SACH WHERE MASH = ?",
      [id]
    );
    return result.affectedRows > 0;
  },
};
