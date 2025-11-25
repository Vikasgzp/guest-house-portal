// src/api/fakeApi.js

// ---------- IN-MEMORY DATA ----------

let rooms = [
  {
    id: 1,
    number: "101",
    type: "Single AC",
    capacity: 1,
    pricePerNight: 1200,
    status: "available",
  },
  {
    id: 2,
    number: "102",
    type: "Double Non-AC",
    capacity: 2,
    pricePerNight: 900,
    status: "occupied",
  },
];

let guests = [
  {
    id: 1,
    fullName: "Dr. A. Sharma",
    email: "asharma@nitj.ac.in",
    phone: "9876543210",
    category: "Faculty Guest",
    department: "CSE",
  },
  {
    id: 2,
    fullName: "Parent of Student",
    email: "parent@example.com",
    phone: "9988776655",
    category: "Parent",
    department: "ECE",
  },
];

let bookings = [
  {
    id: 1,
    roomId: 1,
    guestId: 1,
    checkInDate: "2025-11-20",
    checkOutDate: "2025-11-22",
    numNights: 2,
    status: "checked-in",
    totalPrice: 2400,
    isPaid: false,
  },
];

// Simple app-wide settings (for Settings page)
let settings = {
  taxPercent: 12,
  breakfastPrice: 150,
  lunchPrice: 250,
  dinnerPrice: 230,
};

// ---------- HELPERS ----------

function simulateDelay(result, delay = 400) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(result), delay);
  });
}

function getActiveBookingsForRoom(roomId) {
  return bookings.filter(
    (b) =>
      b.roomId === roomId &&
      b.status !== "checked-out" &&
      b.status !== "cancelled"
  );
}

function updateRoomStatusForRoom(roomId) {
  const room = rooms.find((r) => r.id === roomId);
  if (!room) return;

  const active = getActiveBookingsForRoom(roomId);

  // If there is any active booking, mark occupied; else available
  room.status = active.length > 0 ? "occupied" : "available";
}

// ---------- ROOMS API ----------

export function getRooms() {
  return simulateDelay([...rooms]);
}

export function createRoom(data) {
  const newRoom = {
    id: rooms.length ? Math.max(...rooms.map((r) => r.id)) + 1 : 1,
    ...data,
  };
  rooms.push(newRoom);
  return simulateDelay(newRoom);
}

export function deleteRoom(id) {
  rooms = rooms.filter((room) => room.id !== id);
  // Also remove bookings for that room (optional)
  bookings = bookings.filter((b) => b.roomId !== id);
  return simulateDelay({ success: true });
}

// ---------- GUESTS API ----------

export function getGuests() {
  return simulateDelay([...guests]);
}

export function createGuest(data) {
  const newGuest = {
    id: guests.length ? Math.max(...guests.map((g) => g.id)) + 1 : 1,
    ...data,
  };
  guests.push(newGuest);
  return simulateDelay(newGuest);
}

export function deleteGuest(id) {
  guests = guests.filter((guest) => guest.id !== id);
  // Optional: remove their bookings
  bookings = bookings.filter((b) => b.guestId !== id);
  return simulateDelay({ success: true });
}

// ---------- BOOKINGS API ----------

export function getBookings() {
  return simulateDelay([...bookings]);
}

export function createBooking(data) {
  const newBooking = {
    id: bookings.length ? Math.max(...bookings.map((b) => b.id)) + 1 : 1,
    ...data,
  };
  bookings.push(newBooking);

  // Update room status based on active bookings
  updateRoomStatusForRoom(newBooking.roomId);

  return simulateDelay(newBooking);
}

export function deleteBooking(id) {
  const booking = bookings.find((b) => b.id === id);
  bookings = bookings.filter((booking) => booking.id !== id);

  if (booking) {
    updateRoomStatusForRoom(booking.roomId);
  }

  return simulateDelay({ success: true });
}

export function updateBooking(id, updates) {
  const index = bookings.findIndex((b) => b.id === id);
  if (index === -1) return simulateDelay(null);

  const updated = { ...bookings[index], ...updates };
  bookings[index] = updated;

  updateRoomStatusForRoom(updated.roomId);

  return simulateDelay(updated);
}

// ---------- SETTINGS API ----------

export function getSettings() {
  return simulateDelay({ ...settings });
}

export function updateSettings(newSettings) {
  settings = { ...settings, ...newSettings };
  return simulateDelay({ ...settings });
}
