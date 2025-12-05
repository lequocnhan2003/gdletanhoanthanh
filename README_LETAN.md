# 🎯 QUICK START - LỄTÂN (TÓM TẮT NHANH)

## ✨ File Mới Tạo

| File              | Mô Tả                            | Đường Dẫn       |
| ----------------- | -------------------------------- | --------------- |
| 🏠 Trang Lễ Tân   | Giao diện quản lý đơn đặt        | `letan.html`    |
| ⚙️ Logic Lễ Tân   | Quản lý đơn, trạng thái, dữ liệu | `auth/letan.js` |
| 🎨 Styling Lễ Tân | CSS đẹp, responsive              | `css/letan.css` |

## 🔧 File Được Sửa

| File            | Thay Đổi                              |
| --------------- | ------------------------------------- |
| `admin.html`    | + Menu "Lễ Tân" với icon 🔔           |
| `auth/admin.js` | + Tab "Lễ Tân" trong switch statement |
| `checkout.html` | + Tích hợp lưu đơn đặt qua `letan.js` |

---

## 🚀 Cách Dùng

### 1️⃣ Từ Admin

```
admin.html → Click "Lễ Tân" → letan.html
```

### 2️⃣ Trực Tiếp

```
Mở browser → letan.html
```

---

## 📊 Chức Năng Chính

| #   | Chức Năng         | Cách Sử Dụng             |
| --- | ----------------- | ------------------------ |
| 1   | 🔍 Tìm kiếm       | Gõ tên khách hoặc mã đặt |
| 2   | 🏷️ Lọc trạng thái | Chọn từ dropdown         |
| 3   | 🔄 Làm mới        | Click nút Làm mới        |
| 4   | 👁️ Xem chi tiết   | Click "Xem Chi Tiết"     |
| 5   | ✅ Chấp nhận      | Click "✅ Chấp Nhận"     |
| 6   | ❌ Từ chối        | Click "❌ Từ Chối"       |
| 7   | 🚪 Nhận phòng     | Click "🚪 Nhận Phòng"    |
| 8   | 🚪 Trả phòng      | Click "🚪 Trả Phòng"     |

---

## 🏷️ Trạng Thái Đơn

```
Chờ xác nhận 🟡
    ↓
Đã xác nhận 🟢 → Từ chối ❌
    ↓
Đã nhận phòng 🔵
    ↓
Đã trả phòng ⚫
```

---

## 💰 Dữ Liệu Được Lưu

```javascript
{
  id: "BK1732563891234ABC",           // Mã đặt duy nhất
  customerName: "Nguyễn Văn A",       // Tên khách
  customerEmail: "email@example.com",  // Email
  customerPhone: "0912345678",        // Điện thoại
  hotelName: "Mường Thanh Grand",     // Tên khách sạn
  roomType: "Single",                 // Loại phòng
  roomPrice: 1500000,                 // Giá mỗi đêm
  checkInDate: "2024-12-01",          // Ngày nhận
  checkOutDate: "2024-12-03",         // Ngày trả
  numberOfNights: 2,                  // Số đêm
  services: [...],                    // Dịch vụ
  totalPrice: 3850000,                // Tổng tiền
  status: "Chờ xác nhận",             // Trạng thái
  notes: "",                          // Ghi chú
}
```

---

## ✅ Kiểm Tra & Test

### Kiểm tra 1: Admin Menu

```
✓ Menu "Lễ Tân" xuất hiện trong admin.html
✓ Click vào có chuyển đến letan.html
```

### Kiểm tra 2: Tạo Đơn Mẫu

```
✓ Vào checkout.html
✓ Điền thông tin khách
✓ Click "HOÀN TẤT THANH TOÁN"
✓ Được hiển thị mã đặt
✓ Vào letan.html xem đơn vừa tạo
```

### Kiểm tra 3: Chấp Nhận Đơn

```
✓ Click "Xem Chi Tiết"
✓ Click "✅ Chấp Nhận"
✓ Đơn chuyển thành "Đã xác nhận" 🟢
```

---

## 🎨 Styling Colors

| Màu           | Ý Nghĩa       |
| ------------- | ------------- |
| 🟡 Vàng       | Chờ xác nhận  |
| 🟢 Xanh       | Đã xác nhận   |
| 🔴 Đỏ         | Đã từ chối    |
| 🔵 Xanh dương | Đã nhận phòng |
| ⚫ Xám        | Đã trả phòng  |

---

## 📱 Responsive Design

✅ Desktop (1200px+) - 3+ cột
✅ Tablet (768px) - 2 cột  
✅ Mobile (480px) - 1 cột

---

## 🔐 Permissions

- Admin có thể xem tất cả đơn
- Lễ tân có thể quản lý trạng thái
- Khách có thể xem mã đặt sau khi đặt

---

## 📞 FAQ Nhanh

**Q: Dữ liệu lưu ở đâu?**
A: localStorage của browser

**Q: Có thể export dữ liệu?**
A: Có, qua DevTools Console

**Q: Thay đổi giá phòng như nào?**
A: Chỉnh sửa `checkout.html` dòng `basePrice`

**Q: Thêm dịch vụ mới?**
A: Chỉnh sửa `auth/rooms.js` hàm `getServices()`

**Q: Tích hợp database?**
A: Thay `localStorage` bằng API call

---

**Đã sẵn sàng! Hãy kiểm tra các file và test chức năng.** ✨
