# 📋 HƯỚNG DẪN SỬ DỤNG - TRANG LỄ TÂN QUẢN LÝ ĐẶT PHÒNG

## 📁 Các File Được Tạo/Chỉnh Sửa

### ✨ FILE MỚI TẠO:

1. **`letan.html`** - Trang lễ tân chính

   - Hiển thị danh sách tất cả các đơn đặt phòng
   - Bộ lọc tìm kiếm theo tên khách, mã đặt, trạng thái
   - Modal chi tiết với đầy đủ thông tin phòng, dịch vụ, giá cả
   - Nút hành động: Chấp nhận, Từ chối, Nhận phòng, Trả phòng

2. **`auth/letan.js`** - Logic quản lý lễ tân

   - `getBookings()` - Lấy danh sách đơn đặt
   - `addBooking(customerData)` - Thêm đơn đặt mới
   - `confirmBooking()` - Chấp nhận đơn
   - `rejectBooking()` - Từ chối đơn
   - `checkInBooking()` - Khách nhận phòng
   - `checkOutBooking()` - Khách trả phòng
   - `loadBookings()` - Hiển thị danh sách với bộ lọc

3. **`css/letan.css`** - Styling hoàn chỉnh
   - Responsive design cho mobile, tablet, desktop
   - Gradient header và card hover effects
   - Status badges với màu sắc khác nhau
   - Modal with smooth animations

---

## 🔧 FILE ĐƯỢC CHỈNH SỬA:

### 1. **`admin.html`**

- Thêm menu "Lễ Tân" với icon `fa-concierge-bell`
- Nằm giữa "Khách Hàng" và "Đăng xuất"

### 2. **`auth/admin.js`**

- Cập nhật hàm `openTab()` để xử lý tab "Lễ Tân"
- Khi click menu Lễ Tân, sẽ chuyển hướng tới `letan.html`

### 3. **`checkout.html`**

- Thêm script: `<script src="auth/letan.js"></script>`
- Cập nhật hàm xử lý form thanh toán để:
  - Lưu đơn đặt phòng vào localStorage qua `addBooking()`
  - Tạo mã đặt phòng duy nhất (BK + timestamp)
  - Xóa giỏ hàng dịch vụ sau khi đặt thành công
  - Hiển thị mã đặt phòng cho khách
  - Chuyển hướng về dashboard

---

## 🎯 QUY TRÌNH HOẠT ĐỘNG:

### Từ Phía Khách Hàng:

1. Khách đặt phòng trên `checkout.html`
2. Điền thông tin cá nhân (tên, email, điện thoại)
3. Chọn phương thức thanh toán
4. Bấm "HOÀN TẤT THANH TOÁN"
5. **→ Đơn được lưu vào localStorage với trạng thái "Chờ xác nhận"**
6. Khách nhận được mã đặt phòng (BK...)
7. Quay lại dashboard

### Từ Phía Lễ Tân:

1. Admin click menu "Lễ Tân" → chuyển đến `letan.html`
2. Xem danh sách các đơn đặt phòng
3. Sử dụng bộ lọc tìm kiếm theo:
   - Tên khách hàng
   - Mã đặt phòng
   - Trạng thái (Chờ xác nhận, Đã xác nhận, v.v.)
4. Click "Xem Chi Tiết" để mở modal
5. Trong modal có thể:
   - **Xem đầy đủ thông tin:** Khách, phòng, dịch vụ, giá cả
   - **Chấp nhận** (Chờ xác nhận → Đã xác nhận)
   - **Từ chối** (nhập lý do) → Đã từ chối
   - **Nhận phòng** (Đã xác nhận → Đã nhận phòng)
   - **Trả phòng** (Đã nhận phòng → Đã trả phòng)
6. Các ghi chú có thể được thêm vào bất kỳ lúc nào

---

## 📊 TRẠNG THÁI ĐƠN ĐẶT:

| Trạng Thái        | Màu           | Mô Tả                                        |
| ----------------- | ------------- | -------------------------------------------- |
| **Chờ xác nhận**  | 🟡 Vàng       | Đơn vừa được tạo, chưa được xác nhận         |
| **Đã xác nhận**   | 🟢 Xanh       | Lễ tân đã chấp nhận, khách có thể nhận phòng |
| **Đã từ chối**    | 🔴 Đỏ         | Đơn bị từ chối vì lý do nào đó               |
| **Đã nhận phòng** | 🔵 Xanh dương | Khách đã nhận phòng, đang ở                  |
| **Đã trả phòng**  | ⚫ Xám        | Khách đã trả phòng, hoàn thành               |

---

## 💾 DỮ LIỆU LƯUTRỮ:

Các đơn đặt phòng được lưu trong `localStorage` với key: `hotelBookings`

**Cấu trúc dữ liệu:**

```json
{
  "id": "BK1732563891234ABCDEF",
  "customerName": "Nguyễn Văn A",
  "customerEmail": "nguyenvana@email.com",
  "customerPhone": "0912345678",
  "hotelId": 1,
  "hotelName": "Mường Thanh Grand Đà Nẵng",
  "hotelAddress": "962 Ngô Quyền, Đà Nẵng",
  "amenities": ["🅿️ Bãi đỗ xe", "📶 Wifi miễn phí", ...],
  "roomType": "Single",
  "roomPrice": 1500000,
  "checkInDate": "2024-12-01",
  "checkOutDate": "2024-12-03",
  "numberOfNights": 2,
  "services": [
    {"name": "Ăn sáng tự chọn", "price": 200000, "quantity": 2}
  ],
  "totalServices": 400000,
  "totalPrice": 3400000,
  "status": "Chờ xác nhận",
  "notes": "",
  "createdAt": "2024-11-24T10:30:00.000Z",
  "updatedAt": "2024-11-24T10:30:00.000Z"
}
```

---

## 🎨 STYLING FEATURES:

✅ **Gradient backgrounds** - Hiệu ứng gradient đẹp
✅ **Card hover effects** - Cards nâng lên khi hover
✅ **Smooth animations** - Các animation mượt mà
✅ **Status badges** - Hiển thị trạng thái rõ ràng
✅ **Responsive layout** - Mobile-first design
✅ **Color-coded** - Dễ phân biệt các trạng thái

---

## 🚀 CÁC TÍNH NĂNG:

✅ Xem danh sách tất cả đơn đặt phòng
✅ Tìm kiếm theo tên khách & mã đặt
✅ Lọc theo trạng thái
✅ Xem chi tiết đơn với modal
✅ Hiển thị thông tin phòng đầy đủ
✅ Hiển thị dịch vụ đã chọn
✅ Tính giá tổng cộng
✅ Chấp nhận/Từ chối đơn
✅ Quản lý nhận phòng & trả phòng
✅ Thêm ghi chú cho đơn
✅ Lưu trữ dữ liệu trong localStorage

---

## ⚠️ LƯU Ý QUAN TRỌNG:

1. **Dữ liệu lưutrữ:** Sử dụng localStorage, do đó dữ liệu sẽ bị xóa nếu xóa cache trình duyệt
2. **Giá phòng:** Hiện tại hardcoded là 1,500,000 VND (Single) và 2,250,000 VND (Double)
3. **Mã đặt phòng:** Duy nhất, kết hợp BK + timestamp + random string
4. **Số đêm:** Tính tự động từ ngày nhận và trả phòng
5. **Ghi chú:** Có thể chỉnh sửa trong modal

---

## 📱 RESPONSIVE BREAKPOINTS:

- **Desktop:** 1200px+ (grid 3+ cột)
- **Tablet:** 768px (grid 2 cột)
- **Mobile:** <480px (grid 1 cột)

---

## 🔐 BẢO MẬT:

- Kiểm tra xác thực admin trước khi vào trang lễ tân
- Yêu cầu xác nhận khi từ chối đơn
- Không cho phép các hành động không hợp lệ (vd: trả phòng khi chưa nhận phòng)

---

**Tạo bởi:** GitHub Copilot
**Ngày:** 27/11/2024
