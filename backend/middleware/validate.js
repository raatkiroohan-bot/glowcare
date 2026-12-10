const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(email) {
  return typeof email === 'string' && EMAIL_RE.test(email.trim());
}

function isValidPincode(pincode) {
  return typeof pincode === 'string' && /^[1-9][0-9]{5}$/.test(pincode.trim());
}

function isValidPhone(phone) {
  return typeof phone === 'string' && /^[6-9]\d{9}$/.test(phone.replace(/[\s-]/g, ''));
}

module.exports = { isValidEmail, isValidPincode, isValidPhone };
