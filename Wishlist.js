// ===== WISHLIST PAGE JS =====

/**
 * Show a toast notification
 * @param {string} msg - Message to display
 */
function showToast(msg) {
  const bar = document.getElementById('toastBar');
  document.getElementById('toastMsg').textContent = msg || 'Done!';
  bar.classList.add('show');
  setTimeout(() => bar.classList.remove('show'), 3000);
}

/**
 * Add item to cart (simulated)
 * @param {HTMLElement} btn - The clicked "Add to Cart" button
 */
function addToCart(btn) {
  const name = btn.closest('.wish-card').querySelector('.wish-name').textContent;
  showToast(`"${name}" added to cart!`);

  // Brief button feedback
  btn.textContent = 'Added ✓';
  btn.style.background = '#22c55e';
  setTimeout(() => {
    btn.textContent = 'Add to Cart';
    btn.style.background = '';
  }, 1800);
}

/**
 * Remove item from wishlist with fade-out animation
 * @param {HTMLElement} btn - The clicked heart button
 */
function removeItem(btn) {
  const col = btn.closest('.wishlist-col');

  col.classList.add('removing');

  setTimeout(() => {
    col.remove();
    checkEmpty();
    showToast('Removed from wishlist.');
  }, 300);
}

/**
 * Show empty state if no items remain
 */
function checkEmpty() {
  const grid = document.getElementById('wishlist-grid');
  if (!grid) return;

  const remaining = grid.querySelectorAll('.wishlist-col');
  if (remaining.length === 0) {
    grid.innerHTML = `
      <div class="wishlist-empty">
        <i class="fa-regular fa-heart"></i>
        <p>Your wishlist is empty.</p>
      </div>
    `;
  }
}
// ===== PAGE NAVIGATION =====
function goToPage(page) {
  window.location.href = page;
}

// ===== BACK/FORWARD SUPPORT =====
window.addEventListener("popstate", function () {
  location.reload();
});
