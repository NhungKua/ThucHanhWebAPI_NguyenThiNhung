import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

import { CreateSanPhamDTO } from "../dtos/sanpham/create-sanpham.dto.js";
import { UpdateSanPhamDTO } from "../dtos/sanpham/update-sanpham.dto.js";


export const sanphamRepository = {
  getAll: async () => {
    logger.info("Repository: Fetching all sanphams");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM SanPham");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },
  getById: async (ma) => {
    logger.info("Repository: Fetching sanpham by id");
    try {
      const db = await pool;
      const [rows] = await db.query(
        `SELECT SP.*, DM.TenDanhMuc 
         FROM SanPham SP 
         JOIN DanhMuc DM ON SP.MaDanhMuc = DM.MaDanhMuc
         WHERE SP.Ma = ?`,
        [ma]
      );
      return rows[0];
    } catch (err) {
      logger.error("Repository Error: getById failed", err);
      throw err;
    }
  },
  getByDanhMuc: async (maDanhMuc) => {
    logger.info("Repository: Fetching sanpham by danhmuc");
    const db = await pool;
    const [rows] = await db.query(
      `SELECT * FROM SanPham WHERE MaDanhMuc = ?`,
      [maDanhMuc]
    );
    return rows;
  },
  create: async ({ Ma, Ten, DonGia, MaDanhMuc }) => {
    logger.info(`Repository: Creating SanPham ${Ma}`);
    try {
      const db = await pool;
      await db.query(
        "INSERT INTO SanPham (Ten, DonGia, MaDanhMuc) VALUES (?, ?, ?)",
        [Ten, DonGia, MaDanhMuc]
      );
      return new CreateSanPhamDTO({ Ma, Ten, DonGia, MaDanhMuc });
    } catch (err) {
      logger.error("Repository Error: create failed", err);
      throw err;
    }
 },

 update: async (Ma, { Ten, DonGia, MaDanhMuc }) => {
   logger.info(`Repository: Updating sanpham ${Ma}`);
   try {
     const db = await pool;
     await db.query(
       "UPDATE SanPham SET Ten = ?, DonGia = ?, MaDanhMuc = ? WHERE Ma = ?",
       [Ten, DonGia, MaDanhMuc, Ma]
     );
     return { Ma, Ten, DonGia, MaDanhMuc };
   } catch (err) {
     logger.error(`Repository Error: update failed for Ma ${Ma}`, err);
     throw err;
   }
 },

 delete: async (Ma) => {
    logger.info(`Repository: Deleting sanpham ${Ma}`);
    try {
      const db = await pool;
      await db.query("DELETE FROM SanPham WHERE Ma = ?", [Ma]);
      return true;
    } catch (err) {
      logger.error(`Repository Error: delete failed for Ma ${Ma}`, err);
      throw err;
    }
 },
 searchByName: async (keyword) => {
  logger.info(`Repository: Searching sanpham with keyword: ${keyword}`);
  try {
    const db = await pool;
    const query = `
      SELECT SP.*, DM.TenDanhMuc 
      FROM SanPham SP 
      LEFT JOIN DanhMuc DM ON SP.MaDanhMuc = DM.MaDanhMuc 
      WHERE SP.Ten LIKE ?`;
    const [rows] = await db.query(query, [`%${keyword}%`]);
    return rows;
  } catch (err) {
    logger.error("Repository Error: search failed", err);
    throw err;
  }
},
getPaginated: async (limit, offset, sortField, sortType) => {
  logger.info("Repository: Fetching paginated sanphams");
  try {
    const db = await pool;
    const validSorts = ['DonGia', 'Ten', 'Ma'];
    if (!validSorts.includes(sortField)) sortField = 'Ma';

    const query = `
      SELECT SP.*, DM.TenDanhMuc 
      FROM SanPham SP 
      LEFT JOIN DanhMuc DM ON SP.MaDanhMuc = DM.MaDanhMuc
      ORDER BY ${sortField} ${sortType}
      LIMIT ? OFFSET ?`;
    
    const [rows] = await db.query(query, [limit, offset]);
    return rows;
  } catch (err) {
    logger.error("Repository Error: getPaginated failed", err);
    throw err;
  }
},
getStats: async () => {
  logger.info("Repository: Fetching stats");
  try {
    const db = await pool;
    const query = `
      SELECT d.MaDanhMuc, d.TenDanhMuc, COUNT(s.Ma) as SoLuongSanPham
      FROM DanhMuc d
      LEFT JOIN SanPham s ON d.MaDanhMuc = s.MaDanhMuc
      GROUP BY d.MaDanhMuc, d.TenDanhMuc`;
    const [rows] = await db.query(query);
    return rows;
  } catch (err) {
    logger.error("Repository Error: getStats failed", err);
    throw err;
  }
}
};
