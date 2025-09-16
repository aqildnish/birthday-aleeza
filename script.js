// Interactive wishes page
const addWishBtn = document.getElementById('addWish');
const wishInputDiv = document.getElementById('wishInput');
const submitWishBtn = document.getElementById('submitWish');
const newWishInput = document.getElementById('newWish');
const wishesList = document.querySelector('.wishes-list');

if (addWishBtn) {
  addWishBtn.addEventListener('click', () => {
    wishInputDiv.style.display = 'block';
    newWishInput.focus();
  });
}
if (submitWishBtn) {
  submitWishBtn.addEventListener('click', () => {
    const wishText = newWishInput.value.trim();
    if (wishText) {
      const card = document.createElement('div');
      card.className = 'wish-card';
      card.textContent = wishText + ' 💖';
      wishesList.appendChild(card);
      newWishInput.value = '';
      wishInputDiv.style.display = 'none';
    }
  });
}
// Sweet icon hover effect (for fun)
document.querySelectorAll('.sweet-icons span').forEach(icon => {
  icon.addEventListener('click', () => {
    icon.style.transform = 'scale(1.5) rotate(10deg)';
    setTimeout(() => {
      icon.style.transform = '';
    }, 400);
  });
});
// Add more interactive features as needed!
