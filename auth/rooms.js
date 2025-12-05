// ======================================================
// TẢI DANH SÁCH KHÁCH SẠN (nếu chưa có trong LocalStorage)
// ======================================================
function getHotels() {
  let hotels = localStorage.getItem("hotels");

  if (!hotels) {
    hotels = [
      {
        id: 1,
        name: "Mường Thanh Grand Đà Nẵng",
        slug: "muong-thanh-grand-da-nang",
        location: "Đà Nẵng",
        price: 1500000,
        rating: 4.8,
        reviews: 1604,
        guests: 3,
        available: true,
        image: "muong-thanh-da-nang-hotel.jpg",
        amenities: [
          "🅿️ Bãi đỗ xe",
          "📶 Wifi miễn phí",
          "🏊 Hồ bơi",
          "🍽️ Nhà hàng",
        ],
        address: "962 Ngô Quyền, Đà Nẵng",
        description:
          "Khách sạn 5 sao ven biển với hồ bơi vô cực và tầm nhìn tuyệt đẹp.",
        mainImage: "muong-thanh-da-nang-hotel.jpg",
      },
      {
        id: 2,
        name: "Fusion Suites Sài Gòn",
        slug: "fusion-suites-sai-gon",
        location: "TP.HCM",
        price: 2100000,
        rating: 4.5,
        reviews: 850,
        guests: 2,
        available: true,
        image: "fusion_suites.jpg",
        amenities: [
          "📶 Wifi miễn phí",
          "🧖‍♀️ Spa cao cấp",
          "🍽️ Nhà hàng",
          "☕ Quán cà phê",
        ],
        address: "3-5 Sương Nguyệt Ánh, Quận 1",
        description:
          "Khách sạn spa hiện đại, yên tĩnh ngay trung tâm thành phố.",
        mainImage: "fusion_suites.jpg",
      },
      {
        id: 3,
        name: "InterContinental Hà Nội",
        slug: "inter-continental-ha-noi",
        location: "Hà Nội",
        price: 3500000,
        rating: 4.9,
        reviews: 3200,
        guests: 2,
        available: false,
        image: "intercon_hanoi.jpg",
        amenities: [
          "🅿️ Bãi đỗ xe",
          "📶 Wifi miễn phí",
          "🏊 Hồ bơi",
          "🏋️ Phòng tập",
        ],
        address: "5 Từ Hoa, Tây Hồ",
        description: "Khách sạn sang trọng trên Hồ Tây.",
        mainImage: "intercon_hanoi.jpg",
      },
      // ... bạn có thể thêm tiếp 4-9 nếu muốn
    ];

    localStorage.setItem("hotels", JSON.stringify(hotels));
  }

  return JSON.parse(localStorage.getItem("hotels"));
}

// ======================================================
// HIỂN THỊ DANH SÁCH KHÁCH SẠN
// ======================================================
function displayRooms(hotelList) {
  const resultsContainer = document.getElementById("searchResults");

  // Kiểm tra xem element có tồn tại không
  if (!resultsContainer) {
    console.warn("⚠️ Element #searchResults không tồn tại trên trang này");
    return;
  }

  resultsContainer.innerHTML = "";

  const summaryHeader = document.getElementById("summary-header");
  if (summaryHeader) {
    summaryHeader.textContent = `Tìm thấy ${hotelList.length} khách sạn phù hợp:`;
  }

  if (hotelList.length === 0) {
    resultsContainer.innerHTML =
      "<p class='no-results'>Không tìm thấy khách sạn phù hợp.</p>";
    return;
  }

  hotelList.forEach((hotel) => {
    const buttonClass = hotel.available
      ? "btn-book-room"
      : "btn-book-room disabled";

    const statusText = hotel.available ? "Đặt Ngay" : "HẾT PHÒNG";

    const card = `
      <div class="hotel-card">
          <a href="hotel_detail.html?id=${hotel.id}" class="hotel-detail-link">
              <div class="hotel-image-section">
                  <img src="images/${hotel.image}" alt="${hotel.name}">
                  <button class="view-more-btn">Xem thêm ảnh</button>
              </div>

              <div class="hotel-info-section">
                  <h4>${hotel.name}</h4>
                  <p class="location">📍 ${hotel.location}</p>
                  <div class="amenities">
                      ${
                        Array.isArray(hotel.amenities)
                          ? hotel.amenities.join(", ")
                          : hotel.amenities
                      }
                  </div>
                  <div class="rating">
                      <span class="score">${hotel.rating}/5</span>
                      <span class="reviews">(${hotel.reviews} reviews)</span>
                  </div>
              </div>
          </a>

          <div class="booking-section">
              <div class="final-price">${hotel.price.toLocaleString(
                "vi-VN"
              )} VND</div>
              <p style="font-size:12px;color:#555;">/phòng/đêm</p>
              <button class="${buttonClass}" onclick="bookHotel(${
      hotel.id
    })">${statusText}</button>
          </div>
      </div>
    `;

    resultsContainer.innerHTML += card;
  });
}

// ======================================================
// TÌM KIẾM + SẮP XẾP
// ======================================================
function searchRooms() {
  const location = document.getElementById("hotelLocation").value.toLowerCase();
  const guests = parseInt(document.getElementById("guestCount").value) || 1;
  const sortBy = document.getElementById("sort-by").value;

  let filteredRooms = getHotels().filter((hotel) => {
    const matchesLocation =
      location === "" ||
      hotel.location.toLowerCase().includes(location) ||
      hotel.name.toLowerCase().includes(location);

    const matchesGuests = hotel.guests >= guests;

    return matchesLocation && matchesGuests;
  });

  if (sortBy === "price_asc") filteredRooms.sort((a, b) => a.price - b.price);
  if (sortBy === "price_desc") filteredRooms.sort((a, b) => b.price - a.price);
  if (sortBy === "rating_desc")
    filteredRooms.sort((a, b) => b.rating - a.rating);

  displayRooms(filteredRooms);
}

// ======================================================
// CHUYỂN ĐẾN TRANG CHI TIẾT (KIỂM TRA ROLE)
// ======================================================
function bookHotel(hotelId) {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!currentUser) {
    alert("❌ Vui lòng đăng nhập trước khi đặt phòng!");
    return (window.location.href = "login.html");
  }

  if (currentUser.role !== "user") {
    alert("❌ Chỉ khách hàng mới có quyền đặt phòng!");
    return;
  }

  const hotel = getHotels().find((h) => h.id === hotelId);

  if (!hotel || !hotel.available) {
    return alert("Phòng đã hết. Vui lòng chọn khách sạn khác.");
  }

  localStorage.setItem("selectedHotel", JSON.stringify(hotel));
  window.location.href = "hotel_detail.html?id=" + hotelId;
}

// ======================================================
// DỊCH VỤ THÊM
// ======================================================
function getServices() {
  return [
    {
      id: 101,
      name: "Ăn sáng Buffet",
      price: 200000,
      description: "Buffet sáng phong phú.",
      type: "Food",
    },
    {
      id: 102,
      name: "Đưa đón sân bay",
      price: 450000,
      description: "Xe riêng đưa đón sân bay.",
      type: "Transport",
    },
    {
      id: 103,
      name: "Thuê xe máy",
      price: 150000,
      description: "Thuê xe máy nguyên ngày.",
      type: "Transport",
    },
  ];
}

// ======================================================
// LƯU BOOKING – DÙNG ĐÚNG KEY = "hotelBookings"
// ======================================================
function addBooking(bookingData) {
  let bookings = JSON.parse(localStorage.getItem("hotelBookings")) || [];

  const newBooking = {
    id: Date.now(),
    ...bookingData,
    createdAt: new Date().toISOString(),
    status: "pending",
  };

  bookings.push(newBooking);
  localStorage.setItem("hotelBookings", JSON.stringify(bookings));

  return newBooking;
}

function getBookings() {
  return JSON.parse(localStorage.getItem("hotelBookings")) || [];
}

// ======================================================
// KHI TẢI TRANG
// ======================================================
window.onload = function () {
  if (typeof checkAuth !== "undefined") {
    checkAuth();
  }
  displayRooms(getHotels());
};
