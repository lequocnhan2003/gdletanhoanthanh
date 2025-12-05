# 📋 TEST FLOW: User Booking → Reception Dashboard

## ✅ Flow Chuẩn: Khách đặt phòng → Lễ tân nhận yêu cầu

### **PHẦN A: BÊN PHÍA KHÁCH (User)**

#### 📍 Bước 1: Khách xem danh sách phòng

- **URL**: `http://localhost:5500/rooms.html`
- **Hành động**:
  - Nhập địa điểm, ngày (tùy chọn)
  - Click nút "Đặt Ngay" trên bất kỳ khách sạn nào

#### 📍 Bước 2: Khách xem chi tiết phòng

- **URL**: `http://localhost:5500/hotel_detail.html?id=1`
- **Thông tin hiển thị**:
  - ✅ Tên khách sạn
  - ✅ Địa chỉ
  - ✅ Mô tả
  - ✅ Tiện ích
  - ✅ Giá
  - ✅ Đánh giá
- **Hành động**:
  - Chọn loại phòng (Single, Double, Suite)
  - Click "TIẾN HÀNH ĐẶT PHÒNG"

#### 📍 Bước 3: Khách nhập thông tin & đặt phòng

- **URL**: `http://localhost:5500/checkout.html?id=1&roomType=Single`
- **Form điền thông tin**:
  - ✅ Họ tên: `Nguyễn Văn A`
  - ✅ Email: `nguyenvana@email.com`
  - ✅ Số điện thoại: `0123456789`
  - ✅ CCCD: `123456789012`
  - ✅ Ngày đặt: `2025-12-01`
  - ✅ Ngày trả: `2025-12-03`
  - ✅ Ghi chú: `Cần giường lớn` (tùy chọn)
  - ✅ Phương thức thanh toán: `Thanh toán tại khách sạn`
- **Hành động**: Click "HOÀN TẤT THANH TOÁN"
- **Kết quả mong đợi**:
  - ✅ Thông báo: "Đơn đặt phòng của bạn đã được gửi thành công! Mã đặt phòng: BK..."
  - ✅ Tự động chuyển hướng sang `letan.html?customerName=Nguyễn Văn A`

#### 📍 Bước 4: Khách xem booking history

- **URL**: `http://localhost:5500/booking_history.html`
- **Hành động**:
  - Đăng nhập bằng tài khoản user
  - Xem danh sách booking
  - Click "👁️ Xem Chi Tiết" trên booking vừa tạo
- **Kiểm tra**:
  - ✅ Trạng thái: "Chờ xác nhận" (pending)
  - ✅ Tất cả thông tin khách hàng
  - ✅ Thông tin phòng đặt
  - ✅ Giá tiền, dịch vụ

---

### **PHẦN B: BÊN PHÍA LỄ TÂN (Reception)**

#### 📍 Bước 1: Lễ tân đăng nhập

- **URL**: `http://localhost:5500/login.html`
- **Thông tin**:
  - Username: `letan`
  - Password: `letan`
  - Quyền: Chọn "Lễ Tân" từ dropdown
- **Kết quả**: Tự động vào `letan.html`

#### 📍 Bước 2: Lễ tân xem danh sách booking chờ xác nhận

- **URL**: `http://localhost:5500/letan.html`
- **Kiểm tra**:
  - ✅ Danh sách booking hiển thị
  - ✅ Booking vừa tạo ở trên phải có trong danh sách
  - ✅ Trạng thái là "Chờ xác nhận"
  - ✅ Hiển thị mã booking, tên khách, khách sạn, ngày nhận/trả, tổng giá
  - ✅ Nút "👁️ Xem Chi Tiết"

#### 📍 Bước 3: Lễ tân xem chi tiết booking

- **Hành động**: Click "👁️ Xem Chi Tiết" trên booking
- **Modal hiển thị**:
  - ✅ **Thông tin khách hàng**:
    - Tên: Nguyễn Văn A
    - Email: nguyenvana@email.com
    - Phone: 0123456789
    - CCCD: 123456789012
    - Mã booking: BK...
  - ✅ **Thông tin phòng**:
    - Khách sạn: [tên khách sạn]
    - Địa chỉ: [địa chỉ]
    - Loại phòng: Single
    - Giá: [giá]
    - Ngày nhận: 2025-12-01
    - Ngày trả: 2025-12-03
    - Số đêm: 2 đêm
  - ✅ **Tiện ích**
  - ✅ **Dịch vụ bổ sung** (nếu có)
  - ✅ **Chi tiết giá**
  - ✅ **Ghi chú**: "Cần giường lớn"
  - ✅ **Nút hành động**: "Chấp Nhận" và "Từ Chối"

#### 📍 Bước 4A: Lễ tân CHẤP NHẬN booking

- **Hành động**: Click nút "✔️ Chấp Nhận"
- **Kết quả mong đợi**:
  - ✅ Thông báo: "✓ Đơn đặt phòng đã được xác nhận!"
  - ✅ Trạng thái thay đổi thành "Đã xác nhận"
  - ✅ Nút hành động thay đổi (hiện "Nhận Phòng" thay vì "Chấp Nhận")
  - ✅ Danh sách booking cập nhật (trạng thái thay đổi)

#### 📍 Bước 4B: Lễ tân TỪ CHỐI booking

- **Hành động**: Click nút "✖️ Từ Chối"
- **Bước con**: Nhập lý do từ chối (ví dụ: "Phòng đã hết")
- **Kết quả mong đợi**:
  - ✅ Thông báo: "✗ Đơn đặt phòng đã bị từ chối!"
  - ✅ Trạng thái thay đổi thành "Đã từ chối"
  - ✅ Ghi chú bao gồm lý do từ chối
  - ✅ Danh sách booking cập nhật

---

### **PHẦN C: SYNC DỮ LIỆU - KHÁCH XEM CẬP NHẬT**

#### 📍 Khi Lễ tân Chấp Nhận

- **Khách hành động**:
  - Vào lại `booking_history.html`
  - Mở booking vừa đặt
  - **Kiểm tra**:
    - ✅ Trạng thái: "Đã xác nhận" (NOT "Chờ xác nhận")
    - ✅ Tất cả thông tin vẫn giữ nguyên
    - ✅ Có thể nhìn thấy nút "Nhận Phòng" hoặc tương tự

#### 📍 Khi Lễ tân Từ Chối

- **Khách hành động**:
  - Vào lại `booking_history.html`
  - Mở booking vừa đặt
  - **Kiểm tra**:
    - ✅ Trạng thái: "Đã từ chối"
    - ✅ Ghi chú: "Lý do từ chối: Phòng đã hết"
    - ✅ Không có nút hành động ngoài việc xem chi tiết

---

## 🧪 TEST CHECKLIST

### ✅ User Side

- [ ] Có thể xem danh sách phòng mà không cần đăng nhập
- [ ] Có thể click "Đặt Ngay" chuyển sang hotel_detail.html
- [ ] Có thể xem chi tiết phòng mà không cần đăng nhập
- [ ] Có thể click "TIẾN HÀNH ĐẶT PHÒNG" chuyển sang checkout.html
- [ ] Có thể điền thông tin (tên, email, phone, CCCD, ngày)
- [ ] Booking lưu vào localStorage với trạng thái "Chờ xác nhận"
- [ ] Nhìn thấy thông báo "Đơn đặt phòng thành công"
- [ ] Chuyển sang letan.html
- [ ] Đăng nhập user xem booking_history được danh sách booking
- [ ] Chi tiết booking hiển thị đúng tất cả thông tin

### ✅ Reception Side

- [ ] Lễ tân đăng nhập được
- [ ] Danh sách booking chờ xác nhận hiển thị
- [ ] Booking mới từ user hiện trong danh sách
- [ ] Click xem chi tiết → modal hiển thị đầy đủ thông tin
- [ ] Click "Chấp Nhận" → trạng thái → "Đã xác nhận"
- [ ] Click "Từ Chối" → trạng thái → "Đã từ chối"

### ✅ Sync Data

- [ ] User xem booking_history → trạng thái cập nhật theo quyết định lễ tân
- [ ] User không thể thay đổi trạng thái booking
- [ ] Lễ tân có thể sửa ghi chú, thay đổi trạng thái

---

## 🐛 Troubleshooting

Nếu có vấn đề:

1. **Booking không lưu**:

   - Kiểm tra console (F12 → Console)
   - Kiểm tra localStorage (F12 → Application → LocalStorage)
   - Key: `hotelBookings`

2. **Lễ tân không thấy booking**:

   - Reload trang letan.html
   - Kiểm tra có đăng nhập với role "reception" chưa
   - Kiểm tra localStorage `currentUser`

3. **Trạng thái không cập nhật**:

   - Reload trang booking_history.html
   - Kiểm tra localStorage `hotelBookings` thay đổi chưa

4. **Thông tin khách không hiển thị đúng**:
   - Kiểm tra form checkout.html có điền đủ trường chưa
   - Kiểm tra console có error không

---

## 📊 Dữ Liệu Booking (localStorage)

```json
{
  "id": "BK1234567890ABC",
  "customerName": "Nguyễn Văn A",
  "customerEmail": "nguyenvana@email.com",
  "customerPhone": "0123456789",
  "customerCCCD": "123456789012",
  "hotelId": 1,
  "hotelName": "Mường Thanh Grand Đà Nẵng",
  "hotelAddress": "962 Ngô Quyền, Đà Nẵng",
  "roomType": "Single",
  "roomPrice": 750000,
  "checkInDate": "2025-12-01",
  "checkOutDate": "2025-12-03",
  "numberOfNights": 2,
  "services": [],
  "totalServices": 0,
  "totalPrice": 1500000,
  "notes": "Cần giường lớn",
  "status": "Chờ xác nhận",
  "createdAt": "2025-11-28T...",
  "updatedAt": "2025-11-28T..."
}
```

---

## 🎯 Kết quả mong đợi

✅ **Khi User đặt phòng**:

- Booking xuất hiện trong letan.html với status "Chờ xác nhận"

✅ **Khi Lễ tân Chấp Nhận**:

- Status → "Đã xác nhận"
- User thấy trạng thái cập nhật

✅ **Khi Lễ tân Từ Chối**:

- Status → "Đã từ chối"
- User thấy lý do từ chối trong ghi chú
