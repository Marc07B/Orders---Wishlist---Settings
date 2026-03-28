// ===== SETTINGS PAGE JS =====

// ── Toast ────────────────────────────────────────────────────────────────────
/**
 * Show a toast notification
 * @param {string} msg
 */
function showToast(msg) {
  const bar = document.getElementById('toastBar');
  document.getElementById('toastMsg').textContent = msg || 'Done!';
  bar.classList.add('show');
  setTimeout(() => bar.classList.remove('show'), 3000);
}

// ── Edit Toggle ───────────────────────────────────────────────────────────────
/**
 * Switch Personal Information section to edit mode
 */
function toggleEdit() {
  document.getElementById('infoView').classList.add('d-none');
  document.getElementById('editView').classList.remove('d-none');
  document.getElementById('editActions').classList.remove('d-none');
  document.getElementById('editBtn').classList.add('d-none');
}

/**
 * Cancel editing and revert to view mode
 */
function cancelEdit() {
  document.getElementById('infoView').classList.remove('d-none');
  document.getElementById('editView').classList.add('d-none');
  document.getElementById('editActions').classList.add('d-none');
  document.getElementById('editBtn').classList.remove('d-none');
}

/**
 * Save personal information and sync all display targets
 */
function saveInfo() {
  const name     = document.getElementById('inpName').value.trim();
  const email    = document.getElementById('inpEmail').value.trim();
  const phone    = document.getElementById('inpPhone').value.trim();
  const birthday = document.getElementById('inpBirthday').value;

  // Validate
  if (!name)  { shakeField('inpName');  return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { shakeField('inpEmail'); return; }

  // Update display values
  document.getElementById('dispName').textContent    = name;
  document.getElementById('dispEmail').textContent   = email;
  document.getElementById('dispPhone').textContent   = phone || '—';

  if (birthday) {
    const d = new Date(birthday + 'T00:00:00');
    document.getElementById('dispBirthday').textContent =
      d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  // Sync sidebar & navbar
  const initial = name.charAt(0).toUpperCase();
  setText('sbName',      name);
  setText('sbEmail',     email);
  setText('sbAvatar',    initial);
  setText('navAvatar',   initial);
  setText('navUsername', name);

  cancelEdit();
  showToast('Profile updated successfully!');
}

// ── Field Shake ───────────────────────────────────────────────────────────────
/**
 * Shake an input field to indicate validation error
 * @param {string} id - input element id
 */
function shakeField(id) {
  const el = document.getElementById(id);
  el.classList.remove('shake');
  el.classList.add('error');
  // Force reflow so animation restarts
  void el.offsetWidth;
  el.classList.add('shake');
  setTimeout(() => {
    el.classList.remove('error', 'shake');
  }, 1800);
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

// ── Modals ────────────────────────────────────────────────────────────────────
function openPasswordModal() {
  ['curPw', 'newPw', 'conPw'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('passwordModal').classList.add('open');
}

function openDeleteModal() {
  document.getElementById('confirmDel').value = '';
  document.getElementById('deleteModal').classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

/**
 * Close modal when clicking the dark overlay (not the box itself)
 */
function closeOnOverlay(e, id) {
  if (e.target === document.getElementById(id)) closeModal(id);
}

// ── Password Save ─────────────────────────────────────────────────────────────
function savePassword() {
  const cur  = document.getElementById('curPw').value;
  const nw   = document.getElementById('newPw').value;
  const con  = document.getElementById('conPw').value;

  if (!cur || !nw || !con) { showToast('Please fill in all fields.'); return; }
  if (nw.length < 6)        { showToast('Password must be at least 6 characters.'); return; }
  if (nw !== con)           { showToast('Passwords do not match.'); return; }

  closeModal('passwordModal');
  showToast('Password updated successfully!');
}

// ── Delete Account ────────────────────────────────────────────────────────────
function confirmDelete() {
  const val = document.getElementById('confirmDel').value.trim();
  if (val !== 'DELETE') {
    shakeField('confirmDel');
    showToast('Type DELETE to confirm.');
    return;
  }
  closeModal('deleteModal');
  showToast('Account deletion requested.');
}
