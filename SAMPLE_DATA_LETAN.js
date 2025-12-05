// File này chứa dữ liệu mẫu để bạn test trang lễ tân
// Dán đoạn code này vào DevTools Console để thêm dữ liệu mẫu

// Dữ liệu mẫu - Chạy trong DevTools Console
const sampleBookings = [
  {
    id: "BK1732563891001ABC",
    customerName: "Trần Thị Bích",
    customerEmail: "tran.bich@email.com",
    customerPhone: "0987654321",
    hotelId: 1,
    hotelName: "Mường Thanh Grand Đà Nẵng",
    hotelAddress: "962 Ngô Quyền, Đà Nẵng",
    amenities: ["🅿️ Bãi đỗ xe", "📶 Wifi miễn phí", "🏊 Hồ bơi", "🍽️ Nhà hàng"],
    roomType: "Single",
    roomPrice: 1500000,
    checkInDate: "2024-12-01",
    checkOutDate: "2024-12-03",
    numberOfNights: 2,
    services: [
      { name: "Ăn sáng tự chọn (Buffet)", price: 200000, quantity: 2 },
    ],
    totalServices: 400000,
    totalPrice: 3400000,
    status: "Chờ xác nhận",
    notes: "",
    createdAt: "2024-11-27T08:30:00.000Z",
    updatedAt: "2024-11-27T08:30:00.000Z",
  },
  {
    id: "BK1732563891002ABC",
    customerName: "Nguyễn Văn A",
    customerEmail: "nguyenvana@email.com",
    customerPhone: "0912345678",
    hotelId: 2,
    hotelName: "Fusion Suites Sài Gòn",
    hotelAddress: "3-5 Sương Nguyệt Ánh, Quận 1, TP.HCM",
    amenities: [
      "📶 Wifi miễn phí",
      "🧖‍♀️ Spa cao cấp",
      "🍽️ Nhà hàng",
      "☕ Quán cà phê",
    ],
    roomType: "Double",
    roomPrice: 2250000,
    checkInDate: "2024-12-05",
    checkOutDate: "2024-12-07",
    numberOfNights: 2,
    services: [
      { name: "Đưa đón Sân bay (1 chiều)", price: 450000, quantity: 1 },
      { name: "Ăn sáng tự chọn (Buffet)", price: 200000, quantity: 2 },
    ],
    totalServices: 850000,
    totalPrice: 5350000,
    status: "Đã xác nhận",
    notes: "Khách yêu cầu phòng với cửa sổ hướng biển",
    createdAt: "2024-11-26T10:15:00.000Z",
    updatedAt: "2024-11-27T09:00:00.000Z",
  },
  {
    id: "BK1732563891003ABC",
    customerName: "Lê Quốc Nhân",
    customerEmail: "nhanlq@email.com",
    customerPhone: "0933456789",
    hotelId: 3,
    hotelName: "InterContinental Hà Nội",
    hotelAddress: "5 Từ Hoa, Tây Hồ, Hà Nội",
    amenities: [
      "🅿️ Bãi đỗ xe",
      "📶 Wifi miễn phí",
      "🏊 Hồ bơi",
      "🏋️ Phòng tập",
    ],
    roomType: "Single",
    roomPrice: 3500000,
    checkInDate: "2024-12-10",
    checkOutDate: "2024-12-12",
    numberOfNights: 2,
    services: [{ name: "Thuê xe máy (1 ngày)", price: 150000, quantity: 2 }],
    totalServices: 300000,
    totalPrice: 7300000,
    status: "Đã nhận phòng",
    notes: "Khách đã vào phòng lúc 14:00",
    createdAt: "2024-11-25T14:45:00.000Z",
    updatedAt: "2024-11-27T14:00:00.000Z",
  },
  {
    id: "BK1732563891004ABC",
    customerName: "Phạm Thị Linh",
    customerEmail: "linh.pham@email.com",
    customerPhone: "0901234567",
    hotelId: 4,
    hotelName: "Khách sạn Sunrise Beach",
    hotelAddress: "12 Võ Nguyên Giáp, Đà Nẵng",
    amenities: ["📶 Wifi miễn phí", "🏊 Hồ bơi", "🍽️ Nhà hàng"],
    roomType: "Single",
    roomPrice: 950000,
    checkInDate: "2024-11-28",
    checkOutDate: "2024-11-30",
    numberOfNights: 2,
    services: [],
    totalServices: 0,
    totalPrice: 1900000,
    status: "Đã từ chối",
    notes:
      "Lý do từ chối: Khách sạn hết phòng loại Single trong khoảng thời gian này",
    createdAt: "2024-11-24T16:20:00.000Z",
    updatedAt: "2024-11-27T11:00:00.000Z",
  },
  {
    id: "BK1732563891005ABC",
    customerName: "Đặng Quang Minh",
    customerEmail: "minh.dang@email.com",
    customerPhone: "0922334455",
    hotelId: 8,
    hotelName: "Vinpearl Condotel Nha Trang",
    hotelAddress: "44 Trần Phú, Nha Trang",
    amenities: ["🏋️ Phòng tập", "🏊 Hồ bơi", "🅿️ Bãi đỗ xe"],
    roomType: "Double",
    roomPrice: 1800000,
    checkInDate: "2024-12-15",
    checkOutDate: "2024-12-18",
    numberOfNights: 3,
    services: [
      { name: "Ăn sáng tự chọn (Buffet)", price: 200000, quantity: 3 },
      { name: "Tham quan thành phố (Half-day)", price: 300000, quantity: 1 },
    ],
    totalServices: 900000,
    totalPrice: 6300000,
    status: "Đã trả phòng",
    notes: "Khách trả phòng lúc 11:30, sạch sẽ, vui vẻ. Cho rating 5 sao",
    createdAt: "2024-11-20T13:00:00.000Z",
    updatedAt: "2024-11-27T11:30:00.000Z",
  },
];

// ============================================
// CÁCH SỬ DỤNG:
// ============================================
// 1. Mở letan.html trong trình duyệt
// 2. Nhấn F12 để mở DevTools
// 3. Chuyển sang tab "Console"
// 4. Copy toàn bộ file này vào Console
// 5. Hoặc dán từng đoạn code dưới:

// ============================================
// Bước 1: Lưu dữ liệu mẫu vào localStorage
// ============================================
localStorage.setItem("hotelBookings", JSON.stringify(sampleBookings));
console.log("✅ Đã thêm " + sampleBookings.length + " đơn mẫu!");
console.log("📊 Danh sách đơn:");
sampleBookings.forEach((b) => {
  console.log(`  - ${b.customerName} (${b.id}) - Status: ${b.status}`);
});

// ============================================
// Bước 2: Refresh trang để xem dữ liệu
// ============================================
// window.location.reload();

// ============================================
// CÁC LỆNH HỮUITIỆN:
// ============================================

// Xem tất cả đơn
console.log("Tất cả đơn:", JSON.parse(localStorage.getItem("hotelBookings")));

// Xem đơn theo trạng thái
function getBookingsByStatus(status) {
  const bookings = JSON.parse(localStorage.getItem("hotelBookings"));
  return bookings.filter((b) => b.status === status);
}
console.log("Đơn chờ xác nhận:", getBookingsByStatus("Chờ xác nhận"));

// Xóa tất cả dữ liệu
function clearAllBookings() {
  localStorage.removeItem("hotelBookings");
  console.log("✓ Đã xóa tất cả dữ liệu");
}

// Thêm một đơn mẫu
function addSampleBooking() {
  const bookings = JSON.parse(localStorage.getItem("hotelBookings")) || [];
  const newBooking = {
    id:
      "BK" + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase(),
    customerName: "Khách Mẫu " + (bookings.length + 1),
    customerEmail: "khachmau@email.com",
    customerPhone: "0987654321",
    hotelId: 1,
    hotelName: "Mường Thanh Grand Đà Nẵng",
    hotelAddress: "962 Ngô Quyền, Đà Nẵng",
    amenities: ["🅿️ Bãi đỗ xe", "📶 Wifi miễn phí"],
    roomType: "Single",
    roomPrice: 1500000,
    checkInDate: "2024-12-20",
    checkOutDate: "2024-12-22",
    numberOfNights: 2,
    services: [],
    totalServices: 0,
    totalPrice: 3000000,
    status: "Chờ xác nhận",
    notes: "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  bookings.push(newBooking);
  localStorage.setItem("hotelBookings", JSON.stringify(bookings));
  console.log("✓ Đã thêm đơn mẫu:", newBooking);
}

// Backup dữ liệu
function backupBookings() {
  const data = localStorage.getItem("hotelBookings");
  const blob = new Blob([data], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "bookings_backup_" + new Date().getTime() + ".json";
  a.click();
  console.log("✓ Đã backup dữ liệu");
}

console.log("");
console.log("=== HƯỚNG DẪN TEST ===");
console.log(
  '1. Chạy: localStorage.setItem("hotelBookings", JSON.stringify(sampleBookings));'
);
console.log("2. Refresh trang: window.location.reload();");
console.log("3. Bạn sẽ thấy 5 đơn mẫu trong trang lễ tân");
console.log("");
console.log("=== CÁC LỆNH HỮU TIỆN ===");
console.log('getBookingsByStatus("Chờ xác nhận") - Xem đơn chờ xác nhận');
console.log("clearAllBookings() - Xóa tất cả dữ liệu");
console.log("addSampleBooking() - Thêm 1 đơn mẫu");
console.log("backupBookings() - Backup dữ liệu");
console.log("");
