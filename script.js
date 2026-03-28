// ===== PROFILE PAGE JS =====

const saveBtn   = document.getElementById('saveBtn');
const toast     = document.getElementById('toast');
const fields    = ['firstName', 'lastName', 'phone', 'email'];

let originalValues = {};

// Capture original values on load
function captureOriginals() {
  fields.forEach(id => {
    const el = document.getElementById(id);
    if (el) originalValues[id] = el.value;
  });
}

// Sync display name, email hint, and avatar initial live
function syncCard() {
  const firstName = document.getElementById('firstName').value.trim();
  const lastName  = document.getElementById('lastName').value.trim();
  const fullName  = [firstName, lastName].filter(Boolean).join(' ');

  document.querySelector('.display-name').textContent = fullName || 'Your Name';
  document.querySelector('.avatar').textContent = (firstName.charAt(0) || 'Q').toUpperCase();
}

// Attach live listeners
fields.forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('input', syncCard);
});

// Save
saveBtn.addEventListener('click', () => {
  const emailVal = document.getElementById('email').value.trim();
  const emailOk  = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

  if (!emailOk) {
    shakeInput('email');
    return;
  }

  captureOriginals();
  showToast();
});

// Toast
function showToast() {
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// Shake + red border on invalid field
function shakeInput(fieldId) {
  const wrap  = document.getElementById(fieldId).closest('.input-wrap');
  const input = document.getElementById(fieldId);

  wrap.style.animation = 'none';
  wrap.offsetHeight;
  wrap.style.animation = 'shake 0.4s ease';

  input.style.borderColor = 'rgba(255,107,107,0.8)';
  input.style.boxShadow   = '0 0 0 3px rgba(255,107,107,0.2)';

  setTimeout(() => {
    input.style.borderColor = '';
    input.style.boxShadow   = '';
  }, 1800);
}

// Init
captureOriginals();
syncCard();
// ===== PAGE NAVIGATION =====
function goToPage(page) {
  window.location.href = page;
}

// ===== BACK/FORWARD SUPPORT =====
window.addEventListener("popstate", function () {
  location.reload();
});