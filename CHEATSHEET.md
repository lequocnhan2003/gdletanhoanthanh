# ⚡ CHEATSHEET - LỄTÂN (1 PAGE)

## 🎯 NHANH NHẤT (QUÉT QUA)

### Files

- `letan.html` - Giao diện (NEW) ✅
- `auth/letan.js` - Logic (NEW) ✅
- `css/letan.css` - Style (NEW) ✅
- `admin.html` (MODIFIED) ✅
- `auth/admin.js` (MODIFIED) ✅
- `checkout.html` (MODIFIED) ✅

### Access

```
Admin → Click "Lễ Tân" → letan.html
```

### Functions

| Icon | Tên        | Tác Dụng               |
| ---- | ---------- | ---------------------- |
| 🔍   | Tìm kiếm   | Gõ tên/mã → hiển thị   |
| 🏷️   | Lọc        | Chọn status → hiển thị |
| 👁️   | Chi tiết   | Modal với đầy đủ info  |
| ✅   | Chấp nhận  | → Đã xác nhận 🟢       |
| ❌   | Từ chối    | → Đã từ chối 🔴        |
| 🚪   | Nhận phòng | → Đã nhận phòng 🔵     |
| 🚪   | Trả phòng  | → Đã trả phòng ⚫      |

### Status Flow

```
🟡 Chờ xác nhận
    ├→ ✅ (Chấp nhận) → 🟢 Đã xác nhận
    │                      └→ 🚪 → 🔵 Đã nhận phòng
    │                             └→ 🚪 → ⚫ Đã trả phòng
    └→ ❌ (Từ chối) → 🔴 Đã từ chối
```

---

## 🧪 TEST (3 PHÚT)

```javascript
// 1. Mở letan.html
// 2. F12 → Console
// 3. Copy-paste:

const sampleData = [
  {
    id: "BK123",
    customerName: "Test",
    status: "Chờ xác nhận",
    hotelName: "Sample",
    roomType: "Single",
    roomPrice: 1500000,
    checkInDate: "2024-12-01",
    checkOutDate: "2024-12-03",
    numberOfNights: 2,
    services: [],
    totalServices: 0,
    totalPrice: 3000000,
  },
];

localStorage.setItem("hotelBookings", JSON.stringify(sampleData));
location.reload();
```

---

## 🐛 FIX LỖI (NHANH)

| Vấn Đề           | Fix                       |
| ---------------- | ------------------------- |
| Trang trắng      | F5 refresh                |
| Không thấy menu  | Check admin.html dòng ~53 |
| Không thấy đơn   | Thêm data via console     |
| Modal không mở   | F12 → check console error |
| Status không đổi | Refresh & retry           |

---

## 💾 QUICK COMMANDS

```javascript
// View all bookings
JSON.parse(localStorage.getItem("hotelBookings"));

// Clear all
localStorage.removeItem("hotelBookings");

// Export
copy(
  JSON.stringify(JSON.parse(localStorage.getItem("hotelBookings")), null, 2)
);

// Count by status
const b = JSON.parse(localStorage.getItem("hotelBookings"));
console.table(
  b.map((x) => x.status).reduce((a, s) => ({ ...a, [s]: (a[s] || 0) + 1 }), {})
);
```

---

## 📱 RESPONSIVE

- 📱 Mobile (375px) ✓
- 📱 Tablet (768px) ✓
- 🖥️ Desktop (1920px) ✓

---

## 📚 DOCS

| File                       | Nội Dung          |
| -------------------------- | ----------------- |
| 📖 INDEX.md                | Danh mục tài liệu |
| 📖 README_LETAN.md         | Quick start       |
| 📖 LETAN_DETAILED_GUIDE.md | Chi tiết          |
| 📖 DEPLOYMENT_GUIDE.md     | Triển khai        |
| 📖 PROJECT_SUMMARY.md      | Tóm tắt           |
| 📖 SAMPLE_DATA_LETAN.js    | Data mẫu          |

---

## ✅ CHECKLIST

- [ ] 3 file mới ✓
- [ ] 3 file sửa ✓
- [ ] Test tìm kiếm ✓
- [ ] Test lọc ✓
- [ ] Test chi tiết ✓
- [ ] Test status ✓
- [ ] Test responsive ✓
- [ ] Test data persist ✓

---

**🚀 READY TO GO!**
