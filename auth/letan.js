// Lễ tân - quản lý booking (client-side, localStorage)
const BOOKINGS_STORAGE_KEY = "hotelBookings";

var xx = localStorage.getItem("hotelBookings");
var LocalHotelbookings = JSON.parse(xx);
console.log(LocalHotelbookings);

function getBookings() {
  const data = localStorage.getItem(BOOKINGS_STORAGE_KEY);
  const list = data ? JSON.parse(data) : [];

  // Normalize legacy/variant fields so UI can rely on consistent names
  const normalized = list.map((b) => {
    const nb = Object.assign({}, b);
    if (!nb.customerName && nb.name) nb.customerName = nb.name;
    if (!nb.customerEmail && nb.email) nb.customerEmail = nb.email;
    if (!nb.customerPhone && nb.phone) nb.customerPhone = nb.phone;
    if (!nb.customerCCCD && nb.cccd) nb.customerCCCD = nb.cccd;

    if (!nb.name && nb.customerName) nb.name = nb.customerName;
    if (!nb.email && nb.customerEmail) nb.email = nb.customerEmail;
    if (!nb.phone && nb.customerPhone) nb.phone = nb.customerPhone;
    if (!nb.cccd && nb.customerCCCD) nb.cccd = nb.customerCCCD;

    if (nb.status) {
      const s = String(nb.status).toLowerCase();
      if (s === "pending") nb.status = "Chờ xác nhận";
      else if (s === "confirmed" || s === "confirm") nb.status = "Đã xác nhận";
      else if (s === "rejected" || s === "declined") nb.status = "Đã từ chối";
      else if (s === "checkedin" || s === "received" || s === "đã nhận phòng")
        nb.status = "Đã nhận phòng";
      else if (s === "checkedout" || s === "đã trả phòng")
        nb.status = "Đã trả phòng";
    }

    return nb;
  });

  // try to persist normalized form for future reads
  try {
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(normalized));
  } catch (e) {
    // ignore
  }

  return normalized;
}

function saveBookings(bookings) {
  localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
}

function generateBookingCode() {
  return (
    "BK" + Date.now() + Math.random().toString(36).substring(2, 9).toUpperCase()
  );
}

function calculateNights(checkIn, checkOut) {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  return nights > 0 ? nights : 1;
}

function addBooking(customerData) {
  const bookings = getBookings();

  const booking = {
    id: generateBookingCode(),
    customerName: customerData.name || customerData.customerName || "",
    customerEmail: customerData.email || customerData.customerEmail || "",
    customerPhone: customerData.phone || customerData.customerPhone || "",
    customerCCCD: customerData.cccd || customerData.customerCCCD || "",
    hotelId: customerData.hotelId,
    hotelName: customerData.hotelName,
    hotelAddress: customerData.hotelAddress || "",
    amenities: customerData.amenities || [],
    roomType: customerData.roomType || "Single",
    roomPrice: customerData.roomPrice || 0,
    checkInDate: customerData.checkInDate,
    checkOutDate: customerData.checkOutDate,
    numberOfNights:
      customerData.numberOfNights ||
      calculateNights(customerData.checkInDate, customerData.checkOutDate),
    services: customerData.services || [],
    totalServices: customerData.totalServices || 0,
    totalPrice: customerData.totalPrice || 0,
    notes: customerData.notes || "",
    status: "Chờ xác nhận",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  bookings.push(booking);
  saveBookings(bookings);
  return booking;
}

function getStatusClass(status) {
  const map = {
    "Chờ xác nhận": "status-pending",
    "Đã xác nhận": "status-confirmed",
    "Đã từ chối": "status-rejected",
    "Đã nhận phòng": "status-checkin",
    "Đã trả phòng": "status-checkout",
  };
  return map[status] || "";
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (isNaN(d)) return dateStr;
  return d.toLocaleDateString("vi-VN");
}

function loadBookings() {
  const bookings = getBookings();
  const bookingsList = document.getElementById("bookingsList");
  if (!bookingsList) return;

  if (bookings.length === 0) {
    bookingsList.innerHTML =
      '<p class="no-bookings">Không có đơn đặt phòng nào.</p>';
    return;
  }

  const searchInput =
    document.getElementById("searchInput")?.value.toLowerCase() || "";
  const filterStatus = document.getElementById("filterStatus")?.value || "";

  const LocalHotelbookings = bookings.filter((booking) => {
    const nameMatch =
      booking.customerName &&
      booking.customerName.toLowerCase().includes(searchInput);
    const idMatch = String(booking.id || "")
      .toLowerCase()
      .includes(searchInput);
    const matchStatus = !filterStatus || booking.status === filterStatus;
    return (nameMatch || idMatch) && matchStatus;
  });

  if (LocalHotelbookings.length === 0) {
    bookingsList.innerHTML =
      '<p class="no-bookings">Không tìm thấy đơn đặt phòng phù hợp.</p>';
    return;
  }

  let html = '<div class="bookings-grid">';

  LocalHotelbookings.forEach((b) => {
    const statusClass = getStatusClass(b.status);
    html += `
      <div class="booking-card ${statusClass}">
        <div class="booking-header">
          <h4>${b.customerName || b.name || "Khách"}</h4>
          <span class="booking-code">${b.id}</span>
        </div>
        <div class="booking-info">
          <p><strong>Hotel:</strong> ${b.hotelName || ""}</p>
          <p><strong>Loại Phòng:</strong> ${b.roomType || ""}</p>
          <p><strong>Ngày Nhận:</strong> ${formatDate(b.checkInDate)}</p>
          <p><strong>Ngày Trả:</strong> ${formatDate(b.checkOutDate)}</p>
          <p><strong>Tổng Giá:</strong> <span class="price">${(
            b.totalPrice || 0
          ).toLocaleString("vi-VN")} VND</span></p>
        </div>
        <div class="booking-status">
          <span class="status-badge ${statusClass}">${b.status || ""}</span>
        </div>
        <button class="btn-view-detail" onclick="viewBookingDetail('${
          b.id
        }')">Xem Chi tiết</button>
      </div>
    `;
  });
  html += "</div>";
  bookingsList.innerHTML = html;
}

let currentBookingId = null;
function viewBookingDetail(id) {
  currentBookingId = id;
  const bookings = getBookings();
  const booking = bookings.find((b) => b.id === id);
  if (!booking) return;

  const modal = document.getElementById("bookingModal");
  if (!modal) return;

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value !== undefined && value !== null ? value : "";
  };

  setText("customerName", booking.customerName || booking.name || "");
  setText("customerEmail", booking.customerEmail || booking.email || "");
  setText("customerPhone", booking.customerPhone || booking.phone || "");
  setText("customerCCCD", booking.customerCCCD || booking.cccd || "");
  setText("bookingCode", booking.id || "");

  setText("hotelName", booking.hotelName || "");
  setText("hotelAddress", booking.hotelAddress || "");
  setText("roomType", booking.roomType || "");
  setText(
    "roomPrice",
    booking.roomPrice ? booking.roomPrice.toLocaleString("vi-VN") + " VND" : ""
  );
  setText("checkInDate", formatDate(booking.checkInDate));
  setText("checkOutDate", formatDate(booking.checkOutDate));
  setText("numberOfNights", (booking.numberOfNights || 1) + " đêm");

  const amenitiesEl = document.getElementById("amenitiesList");
  if (amenitiesEl)
    amenitiesEl.textContent =
      (booking.amenities && booking.amenities.join(", ")) ||
      "Không có tiện ích đặc biệt";

  const servicesEl = document.getElementById("servicesList");
  if (servicesEl) {
    if (booking.services && booking.services.length > 0) {
      let html =
        '<table class="services-table"><tr><th>Dịch Vụ</th><th>Giá</th><th>Số Lượng</th><th>Tổng</th></tr>';
      booking.services.forEach((s) => {
        const qty = s.quantity || 1;
        const total = (s.price || 0) * qty;
        html += `<tr><td>${s.name}</td><td>${(s.price || 0).toLocaleString(
          "vi-VN"
        )} VND</td><td>${qty}</td><td>${total.toLocaleString(
          "vi-VN"
        )} VND</td></tr>`;
      });
      html += "</table>";
      servicesEl.innerHTML = html;
    } else {
      servicesEl.innerHTML = "<p>Không có dịch vụ bổ sung.</p>";
    }
  }

  const priceRoomEl = document.getElementById("priceRoom");
  if (priceRoomEl)
    priceRoomEl.textContent =
      ((booking.roomPrice || 0) * (booking.numberOfNights || 1)).toLocaleString(
        "vi-VN"
      ) + " VND";
  const priceServicesEl = document.getElementById("priceServices");
  if (priceServicesEl)
    priceServicesEl.textContent =
      (booking.totalServices || 0).toLocaleString("vi-VN") + " VND";
  const totalPriceEl = document.getElementById("totalPrice");
  if (totalPriceEl)
    totalPriceEl.textContent =
      (booking.totalPrice || 0).toLocaleString("vi-VN") + " VND";

  const statusEl = document.getElementById("currentStatus");
  if (statusEl) {
    statusEl.textContent = booking.status || "";
    statusEl.className = "status-badge " + getStatusClass(booking.status);
  }

  const notesEl = document.getElementById("notes");
  if (notesEl) notesEl.value = booking.notes || "";

  updateActionButtons(booking.status);
  modal.style.display = "block";
}

function updateActionButtons(status) {
  const confirmBtn = document.getElementById("confirmBtn");
  const rejectBtn = document.getElementById("rejectBtn");
  const checkInBtn = document.getElementById("checkInBtn");
  const checkOutBtn = document.getElementById("checkOutBtn");
  if (!confirmBtn || !rejectBtn || !checkInBtn || !checkOutBtn) return;

  confirmBtn.style.display = "none";
  rejectBtn.style.display = "none";
  checkInBtn.style.display = "none";
  checkOutBtn.style.display = "none";

  if (status === "Chờ xác nhận") {
    confirmBtn.style.display = "inline-block";
    rejectBtn.style.display = "inline-block";
  } else if (status === "Đã xác nhận") {
    checkInBtn.style.display = "inline-block";
    rejectBtn.style.display = "inline-block";
  } else if (status === "Đã nhận phòng") {
    checkOutBtn.style.display = "inline-block";
  }
}

function confirmBooking(id) {
  const bookingId = id || currentBookingId;
  if (!bookingId) return;
  const bookings = getBookings();
  const idx = bookings.findIndex((b) => b.id === bookingId);
  if (idx === -1) return;
  bookings[idx].status = "Đã xác nhận";
  bookings[idx].notes =
    document.getElementById("notes")?.value || bookings[idx].notes;
  bookings[idx].updatedAt = new Date().toISOString();
  saveBookings(bookings);
  alert("✓ Đã xác nhận đơn");
  closeModal();
  loadBookings();
}

function rejectBooking(id) {
  const bookingId = id || currentBookingId;
  if (!bookingId) return;
  const bookings = getBookings();
  const idx = bookings.findIndex((b) => b.id === bookingId);
  if (idx === -1) return;
  const reason = prompt("Vui lòng nhập lý do từ chối:");
  if (reason === null) return;
  bookings[idx].status = "Đã từ chối";
  bookings[idx].notes =
    "Lý do từ chối: " +
    reason +
    "\n" +
    (document.getElementById("notes")?.value || "");
  bookings[idx].updatedAt = new Date().toISOString();
  saveBookings(bookings);
  alert("✗ Đã từ chối đơn");
  closeModal();
  loadBookings();
}

function checkInBooking() {
  const bookings = getBookings();
  const idx = bookings.findIndex((b) => b.id === currentBookingId);
  if (idx === -1) return;
  bookings[idx].status = "Đã nhận phòng";
  bookings[idx].updatedAt = new Date().toISOString();
  saveBookings(bookings);
  alert("✓ Khách đã nhận phòng");
  closeModal();
  loadBookings();
}

function checkOutBooking() {
  const bookings = getBookings();
  const idx = bookings.findIndex((b) => b.id === currentBookingId);
  if (idx === -1) return;
  bookings[idx].status = "Đã trả phòng";
  bookings[idx].updatedAt = new Date().toISOString();
  saveBookings(bookings);
  alert("✓ Đã trả phòng");
  closeModal();
  loadBookings();
}

function closeModal() {
  const modal = document.getElementById("bookingModal");
  if (modal) modal.style.display = "none";
  currentBookingId = null;
}

function initEventListeners() {
  const searchInput = document.getElementById("searchInput");
  const filterStatus = document.getElementById("filterStatus");
  if (searchInput) searchInput.addEventListener("keyup", loadBookings);
  if (filterStatus) filterStatus.addEventListener("change", loadBookings);
}

function checkReceptionAccess() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser || currentUser.role !== "reception") {
    alert(
      "❌ Bạn không có quyền truy cập trang này!\\n\\nChỉ có tài khoản LỄ TÂN mới có thể vào."
    );
    window.location.href = "login.html";
    return false;
  }
  return true;
}

window.addEventListener("DOMContentLoaded", function () {
  if (!checkReceptionAccess()) return;
  loadBookings();
  initEventListeners();
});
