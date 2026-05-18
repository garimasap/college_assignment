
const products = [
  { name: "Web Development Bootcamp", price: 4999 },
  { name: "UI/UX Design Kit", price: 2499 },
  { name: "JavaScript Mastery Ebook", price: 1299 },
  { name: "Cloud Computing Basics", price: 3499 },
  { name: "React Complete Guide", price: 3999 }
];

const productContainer = document.getElementById('productDisplay');

function displayProducts() {
  let html = '';
  for (let i = 0; i < products.length; i++) {
    html += `
      <div class="product-item">
        <span class="product-name">📘 ${products[i].name}</span>
        <span class="product-price">Rs. ${products[i].price.toLocaleString()}</span>
      </div>
    `;
  }
  productContainer.innerHTML = html;
}

function calculateTotal() {
  let total = 0;
  for (let i = 0; i < products.length; i++) {
    total += products[i].price;
  }
  return total;
}

function displayTotal() {
  const total = calculateTotal();
  const totalDiv = document.getElementById('totalPrice');
  totalDiv.innerHTML = `💰 Total Price (all items): Rs. ${total.toLocaleString()}`;
}

function displayCurrentDate() {
  const now = new Date();
  const options = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  };
  const formattedDate = now.toLocaleDateString('en-US', options);
  const dateDiv = document.getElementById('dateDisplay');
  dateDiv.textContent = formattedDate;
}

window.addEventListener('DOMContentLoaded', () => {
  displayProducts();
  displayTotal();
  displayCurrentDate();
  setInterval(displayCurrentDate, 1000);
});