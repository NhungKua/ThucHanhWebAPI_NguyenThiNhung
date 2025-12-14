import { pool } from "../config/database.js";

export const giabanRepository = {
  // Giá hiện tại của 1 mặt hàng
  getCurrentPrice: async (MaHang) => {
    const db = await pool;
    const [rows] = await db.query(
      "SELECT * FROM GiaBan WHERE MaHang = ? AND CURDATE() BETWEEN NgayBD AND NgayKT", 
      [MaHang]
    );
    return rows; // Có thể có nhiều mức giá nếu dữ liệu nhập trùng, trả về mảng
  },

  // Lịch sử giá
  getAllHistory: async (MaHang) => {
    const db = await pool;
    const [rows] = await db.query("SELECT * FROM GiaBan WHERE MaHang = ?", [MaHang]);
    return rows;
  },

  // CRUD Giá bán
  create: async (data) => {
    const db = await pool;
    await db.query("INSERT INTO GiaBan SET ?", data);
    return data;
  },

  update: async (MaGB, data) => {
    const db = await pool;
    await db.query("UPDATE GiaBan SET ? WHERE MaGB = ?", [data, MaGB]);
    return { MaGB, ...data };
  },

  delete: async (MaGB) => {
    const db = await pool;
    await db.query("DELETE FROM GiaBan WHERE MaGB = ?", [MaGB]);
    return true;
  }
};