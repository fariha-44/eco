  
let cart = [];
const cartCountSpan = document.getElementById('cart-count');
const cartLink = document.getElementById('cart-link');
const cartInfoSection = document.getElementById('cartinfo');

// Create a container to show cart items dynamically
const cartDisplay = document.createElement('div');
cartDisplay.style.background = '#fff';
cartDisplay.style.borderRadius = '10px';
cartDisplay.style.padding = '20px';
cartDisplay.style.marginTop = '20px';
cartDisplay.style.boxShadow = '0 4px 16px rgba(0,0,0,0.1)';
cartInfoSection.appendChild(cartDisplay);

// Add product to cart
document.querySelectorAll('.add-cart-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    const product = e.target.parentElement;
    const name = product.querySelector('h2').textContent;
    const price = product.querySelector('p').textContent;
    const img = product.querySelector('img').src;

    // Add to cart
    cart.push({ name, price, img });
    updateCart();
    cartLink.classList.add('cart-animate');
    setTimeout(() => cartLink.classList.remove('cart-animate'), 500);
  });
});

// Update the cart display
function updateCart() {
  cartCountSpan.textContent = cart.length;
  cartDisplay.innerHTML = ''; // Clear old items

  if (cart.length === 0) {
    cartDisplay.innerHTML = '<p style="color:#333;">🛒 Your cart is empty.</p>';
    return;
  }

  cart.forEach((item, index) => {
    const div = document.createElement('div');
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'space-between';
    div.style.marginBottom = '12px';
    div.style.borderBottom = '1px solid #eee';
    div.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;">
        <img src="${item.img}" width="50" height="50" style="border-radius:6px;object-fit:cover;">
        <div>
          <h4 style="margin:0;color:#222;">${item.name}</h4>
          <p style="margin:0;color:#555;">${item.price}</p>
        </div>
      </div>
      <button style="background:#dc3545;color:white;border:none;border-radius:6px;padding:6px 12px;cursor:pointer;">
        Remove
      </button>
    `;
    div.querySelector('button').addEventListener('click', () => {
      cart.splice(index, 1);
      updateCart();
    });
    cartDisplay.appendChild(div);
  });
}

// Animate products on scroll
function animateProducts() {
  const products = document.querySelectorAll('.product');
  const triggerBottom = window.innerHeight * 0.9;
  products.forEach(product => {
    const boxTop = product.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      product.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', animateProducts);
window.addEventListener('load', animateProducts);