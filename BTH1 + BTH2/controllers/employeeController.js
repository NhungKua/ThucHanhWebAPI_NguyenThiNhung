import { employeeRepo } from "../repositories/employee.js";

export const getEmployees = async (req, res) => {
  try {
    const employees = await employeeRepo.getEmployees();
    res.json(employees);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// GET: /employees/name/:tenNV
export const getNhanVien_TenNV = async (req, res) => {
    try {
      const { tenNV } = req.params;
      const data = await employeeRepo.getNhanVien_TenNV(tenNV);
      res.json(data);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
  
  // GET: /employees/name-phone/:tenNV/:sdt
  export const getNhanVien_TenNV_SDT = async (req, res) => {
    try {
      const { tenNV, sdt } = req.params;
      const data = await employeeRepo.getNhanVien_TenNV_SDT(tenNV, sdt);
      res.json(data);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
  
  // GET: /employees/filter/:tenNV/:gt/:sdt
  export const getNhanVien_TenNV_GT_SDT = async (req, res) => {
    try {
      const { tenNV, gt, sdt } = req.params;
      const data = await employeeRepo.getNhanVien_TenNV_GT_SDT(tenNV, gt, sdt);
      res.json(data);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
  
  // PUT update
  export const putNhanVien = async (req, res) => {
    try {
      const nv = req.body; // lấy dữ liệu JSON client gửi lên
  
      const result = await employeeRepo.updateNhanVien(nv);
  
      if (!result) {
        return res.status(404).json({ message: "Không tìm thấy nhân viên!" });
      }
  
      res.json({
        message: "Cập nhật nhân viên thành công!",
        nhanVien: nv
      });
  
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };