export function GenerateUserId() {
  const randomFourDigits = Math.floor(1000 + Math.random() * 9000);

  return randomFourDigits;
}
export function GenerateAdminId() {
  const randomFourDigits = Math.floor(1000 + Math.random() * 9000);

  return randomFourDigits;
}

export function GenerateHotelId() {
  const randomFourDigits = Math.floor(1000 + Math.random() * 9000);

  return randomFourDigits;
}

export function GenerateHotelImageId() {
  const randomFourDigits = Math.floor(1000 + Math.random() * 9000);

  return randomFourDigits;
}

export function GenerateRoomImageId() {
  const randomFourDigits = Math.floor(1000 + Math.random() * 9000);

  return randomFourDigits;
}

export function GenerateAuthorId() {
  const randomFourDigits = Math.floor(1000 + Math.random() * 9000);

  return randomFourDigits;
}

export function GenerateLocationId() {
  const randomFourDigits = Math.floor(1000 + Math.random() * 9000);

  return randomFourDigits;
}

export function GenerateFacilitiesId() {
  const randomFourDigits = Math.floor(1000 + Math.random() * 9000);

  return randomFourDigits;
}

export function GenerateGlobalId() {
  const randomFourDigits = Math.floor(1000 + Math.random() * 9000);

  return randomFourDigits;
}

export function GenerateRoomCategoryId() {
  const randomFourDigits = Math.floor(1000 + Math.random() * 9000);

  return randomFourDigits;
}

export function GenerateRoomId() {
  const randomFourDigits = Math.floor(1000 + Math.random() * 9000);

  return randomFourDigits;
}

export function GenerateBlogCategoryId() {
  const randomFourDigits = Math.floor(1000 + Math.random() * 9000);

  return randomFourDigits;
}

//! Transaction id
export function generateUniqueId() {
  const timestamp = new Date().getTime().toString(36);
  const randomString = Math.random().toString(36).substr(2, 5);

  return `${timestamp}${randomString}`.toUpperCase();
}

// Example usage:

//!Order id
export function generateFormattedId() {
  const randomFourDigits = Math.floor(1000 + Math.random() * 9000);

  return randomFourDigits;
}
//! Transaction id
export function generateTransactionId() {
  const timestamp = new Date().getTime().toString(36);
  const randomString = Math.random().toString(36).substr(2, 5);

  return `${timestamp}${randomString}`.toUpperCase();
}
export function generatePaymentID() {
  const randomEightDigits = Math.floor(10000000 + Math.random() * 90000000);

  return randomEightDigits;
}
