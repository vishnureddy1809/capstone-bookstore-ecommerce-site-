let cartCount = 0;
const cart = [];

function addToCart(name, price) {
  cart.push({ name, price });
  cartCount++;
  document.getElementById('cart-count').textContent = cartCount;
  alert(`${name} added to cart.`);
}

function showCart() {
  const cartSection = document.getElementById('cart-items');
  if (cart.length === 0) {
    cartSection.innerHTML = "<p>No items in cart.</p>";
    return;
  }

  let content = "<h2>Your Cart</h2><ul>";
  let total = 0;
  cart.forEach(item => {
    content += `<li>${item.name} - ₹${item.price}</li>`;
    total += item.price;
  });
  content += `</ul><p><strong>Total: ₹${total}</strong></p>`;
  cartSection.innerHTML = content;
}
