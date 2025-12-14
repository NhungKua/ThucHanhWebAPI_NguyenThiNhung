export class NhanVienDTO {
    constructor({ MANV, HOTEN, NGAYSINH, PHAI, DIACHI, MAPB, TENPB }) {
      this.MANV = MANV;
      this.HOTEN = HOTEN;
      this.NGAYSINH = NGAYSINH;
      this.PHAI = PHAI;
      this.DIACHI = DIACHI;
      this.MAPB = MAPB;
      this.TENPB = TENPB || null; // Kèm tên phòng ban nếu có join
    }
}