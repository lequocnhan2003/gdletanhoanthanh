# 🏨 HƯỚNG DẪN CHI TIẾT - TRANG LỄ TÂN

## 📖 MỤC LỤC

1. [Giới Thiệu](#giới-thiệu)
2. [Cách Truy Cập](#cách-truy-cập)
3. [Giao Diện Chính](#giao-diện-chính)
4. [Các Tính Năng](#các-tính-năng)
5. [Quy Trình Công Việc](#quy-trình-công-việc)
6. [Troubleshooting](#troubleshooting)

---

## 🎯 Giới Thiệu

Trang lễ tân là nơi quản lý toàn bộ các đơn đặt phòng từ khách hàng. Lễ tân có thể:

- ✅ Xem danh sách đơn đặt
- ✅ Tìm kiếm & lọc đơn
- ✅ Xem chi tiết đầy đủ thông tin phòng & dịch vụ
- ✅ Chấp nhận hoặc từ chối đơn
- ✅ Quản lý nhận/trả phòng
- ✅ Thêm ghi chú cho đơn

---

## 🚀 Cách Truy Cập

### Cách 1: Từ Trang Admin

1. Đăng nhập vào trang **Admin** (`admin.html`)
2. Trên sidebar menu, click **"Lễ Tân"** (icon 🔔)
3. Bạn sẽ được chuyển đến trang `letan.html`

### Cách 2: Truy Cập Trực Tiếp

- Mở URL: `letan.html` trong trình duyệt

---

## 🎨 Giao Diện Chính

### Header

```
🏨 Lễ Tân Khách Sạn
Quản Lý Đơn Đặt Phòng Của Khách
```

### Phần Bộ Lọc & Tìm Kiếm

```
[Tìm theo tên khách hoặc mã đặt...]  [Trạng thái ▼]  [🔄 Làm mới]
```

### Danh Sách Đơn (Dạng Card)

Mỗi thẻ hiển thị:

- 👤 Tên khách + Mã đặt
- 🏨 Tên khách sạn
- 🛏️ Loại phòng
- 📅 Ngày nhận/trả
- 💰 Tổng giá
- 🏷️ Trạng thái (badge màu)
- 👁️ Nút "Xem Chi Tiết"

---

## ⚙️ Các Tính Năng Chi Tiết

### 1. 🔍 Tìm Kiếm

```javascript
Tìm theo:
- Tên khách hàng (vd: "Nguyễn Văn A")
- Mã đặt phòng (vd: "BK1732563891234ABC")
```

**Ví dụ:**

- Gõ "Nguyễn" → hiển thị tất cả đơn của khách tên "Nguyễn"
- Gõ "BK17325" → hiển thị đơn có mã này

### 2. 🏷️ Lọc Theo Trạng Thái

```javascript
- Tất cả trạng thái (mặc định)
- Chờ xác nhận (🟡) - đơn mới
- Đã xác nhận (🟢) - được phê duyệt
- Đã từ chối (🔴) - bị hủy
- Đã nhận phòng (🔵) - khách đã vào phòng
- Đã trả phòng (⚫) - hoàn thành
```

### 3. 🔄 Làm Mới

- Nút "🔄 Làm mới" sẽ tải lại dữ liệu từ localStorage
- Icon sẽ quay tròn khi click

### 4. 📊 Xem Chi Tiết (Modal)

Click "Xem Chi Tiết" để mở popup hiển thị:

#### 📋 Thông Tin Khách Hàng

```
Tên Khách: Nguyễn Văn A
Email: nguyenvana@email.com
Điện Thoại: 0912345678
Mã Đặt Phòng: BK1732563891234ABC
```

#### 🏠 Thông Tin Phòng

```
Khách Sạn: Mường Thanh Grand Đà Nẵng
Địa Chỉ: 962 Ngô Quyền, Đà Nẵng
Loại Phòng: Single (Đơn)
Giá Phòng: 1,500,000 VND
Ngày Nhận Phòng: 01/12/2024
Ngày Trả Phòng: 03/12/2024
Số Đêm: 2 đêm
```

#### ✨ Tiện Ích Khách Sạn

```
🅿️ Bãi đỗ xe, 📶 Wifi miễn phí, 🏊 Hồ bơi, 🍽️ Nhà hàng
```

#### 🎁 Dịch Vụ Bổ Sung

Hiển thị bảng:
| Dịch Vụ | Giá | Số Lượng | Tổng |
|---------|-----|---------|------|
| Ăn sáng tự chọn | 200,000 | 2 | 400,000 |
| Đưa đón sân bay | 450,000 | 1 | 450,000 |

#### 💰 Tính Giá

```
Giá Phòng: 3,000,000 VND (1,500,000 × 2 đêm)
Dịch Vụ: 850,000 VND
━━━━━━━━━━━━━━━━━━━
Tổng Cộng: 3,850,000 VND
```

#### 🎯 Trạng Thái & Ghi Chú

- Hiển thị trạng thái hiện tại
- TextArea để thêm ghi chú

#### 🔘 Nút Hành Động

Nút sẽ thay đổi tùy theo trạng thái:

**Khi "Chờ xác nhận":**

- ✅ **Chấp Nhận** (xanh) → Đổi sang "Đã xác nhận"
- ❌ **Từ Chối** (đỏ) → Đổi sang "Đã từ chối" (yêu cầu nhập lý do)

**Khi "Đã xác nhận":**

- 🚪 **Nhận Phòng** (xanh dương) → Đổi sang "Đã nhận phòng"
- ❌ **Từ Chối** (đỏ) → Có thể vẫn hủy

**Khi "Đã nhận phòng":**

- 🚪 **Trả Phòng** (tím) → Đổi sang "Đã trả phòng"

**Khi "Đã từ chối" hoặc "Đã trả phòng":**

- Không hiển thị nút hành động (đơn đã kết thúc)

---

## 📝 Quy Trình Công Việc

### Workflow Mẫu

#### Sáng hôm nay (08:00)

```
1. Bạn truy cập trang Lễ Tân
2. Thấy 5 đơn "Chờ xác nhận"
3. Filter: "Chờ xác nhận"
4. Click "Xem Chi Tiết" cho đơn đầu tiên
5. Kiểm tra thông tin khách, phòng, dịch vụ
6. Nhập ghi chú: "Yêu cầu biết về phòng với cửa sổ"
7. Click "✅ Chấp Nhận"
8. Thông báo: "✓ Đơn đặt phòng đã được xác nhận!"
9. Đơn chuyển sang "Đã xác nhận"
```

#### Chiều hôm nay (16:00)

```
1. Khách đến nhận phòng
2. Bạn tìm đơn: gõ tên khách trong ô tìm kiếm
3. Click "Xem Chi Tiết"
4. Trạng thái hiện tại: "Đã xác nhận"
5. Click "🚪 Nhận Phòng"
6. Thông báo: "✓ Khách đã nhận phòng thành công!"
7. Đơn chuyển sang "Đã nhận phòng"
```

#### Ngày tăng tiếp (10:00)

```
1. Khách thanh toán & trả phòng
2. Bạn tìm đơn
3. Click "Xem Chi Tiết"
4. Trạng thái: "Đã nhận phòng"
5. Click "🚪 Trả Phòng"
6. Thông báo: "✓ Khách đã trả phòng thành công!"
7. Đơn chuyển sang "Đã trả phòng" (hoàn thành)
```

---

## 🛡️ Các Trường Hợp Từ Chối

### Khi Từ Chối Đơn

```javascript
Hệ thống sẽ hỏi: "Vui lòng nhập lý do từ chối:"

Ví dụ lý do:
- "Khách sạn hết phòng loại này"
- "Khách không thanh toán tiền cọc"
- "Yêu cầu của khách không thể thực hiện"
- "Khách hủy đơn"
```

Ghi chú sẽ được lưu tự động với format:

```
Lý do từ chối: [lý do của bạn]
[ghi chú khác nếu có]
```

---

## 💾 Dữ Liệu & Lưu Trữ

### Nơi Lưu Dữ Liệu

Tất cả đơn đặt được lưu trong **localStorage** của trình duyệt

```
Key: 'hotelBookings'
Value: JSON array of bookings
```

### Sao Lưu Dữ Liệu

Để sao lưu:

1. Mở **DevTools** (F12)
2. Tab **Console**
3. Chạy lệnh:

```javascript
copy(
  JSON.stringify(JSON.parse(localStorage.getItem("hotelBookings")), null, 2)
);
```

4. Dán vào file `.json` để sao lưu

---

## ⚡ Shortcuts & Tips

### Phím Tắt

- **Ctrl+L** hoặc **Cmd+L**: Focus vào ô tìm kiếm
- **Escape**: Đóng modal chi tiết

### Tips Hữu Ích

1. ✅ Sắp xếp đơn theo trạng thái để công việc nhanh hơn
2. ✅ Thêm ghi chú chi tiết để các nhân viên khác hiểu
3. ✅ Kiểm tra email khách trước khi từ chối để thông báo lý do
4. ✅ Làm mới trang nếu thấy dữ liệu không cập nhật
5. ✅ Sử dụng mã đặt phòng để tra cứu nhanh

---

## 🐛 Troubleshooting

### ❌ Vấn Đề: Không Thấy Đơn Đặt Nào

**Giải Pháp:**

1. Kiểm tra xem có đơn đặt nào được tạo chưa
2. Thử làm mới trang (F5 hoặc nút 🔄)
3. Kiểm tra bộ lọc trạng thái - có thể filter "Chờ xác nhận" đang bật

### ❌ Vấn Đề: Dữ Liệu Biến Mất

**Giải Pháp:**

1. Đó là lỗi của localStorage - xóa cache → dữ liệu mất
2. Không xóa **Site Data** trong DevTools
3. Hãy sao lưu dữ liệu thường xuyên

### ❌ Vấn Đề: Modal Không Mở

**Giải Pháp:**

1. Kiểm tra console (F12) xem có lỗi JavaScript không
2. Thử refresh trang
3. Đảm bảo file `letan.js` được tải (check Network tab)

### ❌ Vấn Đề: Nút Hành Động Không Hoạt Động

**Giải Pháp:**

1. Kiểm tra trạng thái đơn - có thể trạng thái không cho phép hành động này
2. Ví dụ: Không thể trả phòng nếu chưa nhận phòng
3. Kiểm tra console (F12) xem có lỗi gì không

### ❌ Vấn Đề: Tìm Kiếm Không Hoạt Động

**Giải Pháp:**

1. Kiểm tra xem bạn đã gõ đúng tên/mã không
2. Tìm kiếm không phân biệt hoa/thường
3. Thử xóa bộ lọc trạng thái nếu kết hợp với tìm kiếm

---

## 📞 Hỗ Trợ Thêm

Nếu bạn cần:

- 📧 Thêm tính năng: Chỉnh sửa `letan.js`
- 🎨 Thay đổi styling: Chỉnh sửa `letan.css`
- 📄 Thay đổi giao diện: Chỉnh sửa `letan.html`

---

**Phiên bản:** 1.0
**Cập nhật lần cuối:** 27/11/2024
**Tạo bởi:** GitHub Copilot
