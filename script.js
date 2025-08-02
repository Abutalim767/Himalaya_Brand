// Product List
const products = [
  { name: "Ashvagandha Tablets", price: 150, image: "images/Ashvagandha Tablets.jpg", category: "face" },
  { name: "Aloe Vera Face Gel", price: 180, image: "images/Aloe Vera Face Gel.jpg", category: "face" },
  { name: "Purifying Mud Pack", price: 200, image: "images/Purifying Mud Pack.jpg", category: "face" },
  { name: "Oil Clear Lemon Face Wash", price: 160, image: "images/Oil Clear Lemon Face Wash.jpg", category: "face" },
  { name: "Moisturizing Aloe Vera Lotion", price: 230, image: "images/Moisturizing Aloe Vera Lotio.jpg", category: "face" },
  { name: "Tan Removal Orange Face Wash", price: 170, image: "images/Tan Removal Orange Face Wash.jpg", category: "face" },
  { name: "Gentle Exfoliating Walnut Scrub", price: 180, image: "images/Gentle Exfoliating Walnut Scrub.jpg", category: "face" },
  { name: "Clear Complexion Day Cream", price: 240, image: "images/Clear Complexion Day Cream.jpg", category: "face" },
  { name: "Night Cream with White Lily", price: 260, image: "images/Night Cream with White Lily.jpg", category: "face" },
  { name: "Herbal Lip Balm", price: 99, image: "images/Herbal Lip Balm.jpg", category: "face" },

  { name: "Anti Dandruff Shampoo", price: 220, image: "images/Anti Dandruff Shampoo.jpg", category: "hair" },
  { name: "Protein Hair Cream", price: 150, image: "images/Protein Hair Cream.jpg", category: "hair" },
  { name: "Damage Repair Protein Shampoo", price: 250, image: "images/Damage Repair Protein Shampoo.jpg", category: "hair" },
  { name: "Gentle Daily Care Shampoo", price: 210, image: "images/Gentle Daily Care Shampoo.jpg", category: "hair" },
  { name: "Hair Detangler and Conditioner", price: 190, image: "images/Hair Detangler and Conditioner.jpg", category: "hair" },
  { name: "Anti Hair Fall Hair Oil", price: 180, image: "images/Anti Hair Fall Hair Oil.jpg", category: "hair" },
  { name: "Volume & Thickness Shampoo", price: 230, image: "images/Volume & Thickness Shampoo.jpg", category: "hair" },
  { name: "Herbal Hair Oil with Bhringraj", price: 160, image: "images/Herbal Hair Oil with Bhringraj.jpg", category: "hair" },
  { name: "Baby Shampoo", price: 170, image: "images/Baby Shampoo.jpg", category: "hair" },
  { name: "Scalp Soothing Shampoo", price: 240, image: "images/Scalp Soothing Shampoo.jpg", category: "hair" },

  { name: "Tulsi Syrup", price: 250, image: "images/Tulsi Syrup.jpg", category: "wellness" },
  { name: "Liv.52 Tablets", price: 270, image: "images/Liv.52 Tablets.jpg", category: "wellness" },
  { name: "Koflet Cough Syrup", price: 140, image: "images/Koflet Cough Syrup.jpg", category: "wellness" },
  { name: "Septilin Tablets", price: 290, image: "images/Septilin Tablets.jpg", category: "wellness" },
  { name: "Bresol Tablets", price: 320, image: "images/Bresol Tablets.jpg", category: "wellness" },
  { name: "Gokshura Capsules", price: 330, image: "images/Gokshura Capsules.jpg", category: "wellness" },
  { name: "Shatavari Tablets", price: 310, image: "images/Shatavari Tablets.jpg", category: "wellness" },
  { name: "Abana Tablets", price: 280, image: "images/Abana Tablets.jpg", category: "wellness" },
  { name: "Gasex Tablets", price: 250, image: "images/Gasex Tablets.jpg", category: "wellness" },

  { name: "Refreshing Baby Soap", price: 90, image: "images/Refreshing Baby Soap.jpg", category: "body" },
  { name: "Gentle Baby Wipes", price: 120, image: "images/Gentle Baby Wipes.jpg", category: "body" },
  { name: "Moisturizing Baby Lotion", price: 190, image: "images/Moisturizing Baby Lotion.jpg", category: "body" },
  { name: "Nourishing Skin Cream", price: 170, image: "images/Nourishing Skin Cream.jpg", category: "body" },
  { name: "Rich Cocoa Butter Body Cream", price: 260, image: "images/Rich Cocoa Butter Body Cream.jpg", category: "body" },
  { name: "Refreshing Cucumber Soap", price: 70, image: "images/Refreshing Cucumber Soap.jpg", category: "body" },
  { name: "Bathing Soap Neem & Turmeric", price: 65, image: "images/Bathing Soap Neem & Turmeric.jpg", category: "body" },
  { name: "Intimate Wash for Women", price: 200, image: "images/Intimate Wash for Women.jpg", category: "body" },
  { name: "Pure Hands Hand Sanitizer", price: 60, image: "images/Pure Hands Hand Sanitizer.jpg", category: "body" },
  { name: "Body Lotion Cocoa & Wheatgerm", price: 230, image: "images/Body Lotion Cocoa & Wheatgerm.jpg", category: "body" },

  { name: "Under Eye Cream", price: 260, image: "images/Under Eye Cream.jpg", category: "face" },
  { name: "Almond & Rose Soap", price: 75, image: "images/Almond & Rose Soap.jpg", category: "body" },
  { name: "Baby Powder", price: 110, image: "images/Baby Powder.jpg", category: "body" },
  { name: "Herbal Toothpaste - Complete Care", price: 130, image: "images/Herbal Toothpaste - Complete Care.jpg", category: "wellness" },
  { name: "Refreshing Fruit Face Pack", price: 160, image: "images/Refreshing Fruit Face Pack.jpg", category: "face" },
  { name: "Clear Complexion Soap", price: 80, image: "images/Clear Complexion Soap.jpg", category: "face" },
  { name: "Himalaya Acne-n-Pimple Cream", price: 190, image: "images/Himalaya Acne-n-Pimple Cream.jpg", category: "face" },
  { name: "Soothing Body Butter", price: 250, image: "images/Soothing Body Butter.jpg", category: "body" },
  { name: "Gentle Baby Wash", price: 170, image: "images/Gentle Baby Wash.jpg", category: "body" }
];


// Cart
let cart = [];
let total = 0;

function displayProducts(filter = "all") {
  const grid = document.getElementById("product-grid");
  grid.innerHTML = "";
  const filtered = filter === "all" ? products : products.filter(p => p.category === filter);
  filtered.forEach(p => {
    const div = document.createElement("div");
    div.className = "product-card";
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}" />
      <h4>${p.name}</h4>
      <p>₹${p.price}</p>
      <button onclick="addToCart('${p.name}', ${p.price})">Add to Cart</button>
    `;
    grid.appendChild(div);
  });
}
displayProducts();

// Filter
function filterProducts(cat) {
  displayProducts(cat);
}

// Add to cart
function addToCart(name, price) {
  cart.push({ name, price });
  total += price;
  updateCart();
}

// Update cart UI
function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const totalSpan = document.getElementById("total");
  const cartCount = document.getElementById("cart-count");
  cartItems.innerHTML = "";
  cart.forEach((item, i) => {
    const li = document.createElement("li");
    li.innerHTML = `${item.name} - ₹${item.price}
      <button onclick="removeFromCart(${i})">Remove</button>`;
    cartItems.appendChild(li);
  });
  totalSpan.textContent = total;
  cartCount.textContent = cart.length;
}

// Remove from cart
function removeFromCart(index) {
  total -= cart[index].price;
  cart.splice(index, 1);
  updateCart();
}

// Checkout
function checkout() {
  if (cart.length === 0) return alert("Cart is empty!");
  alert("Thank you for your purchase!");
  cart = [];
  total = 0;
  updateCart();
  toggleCart();
}

// Cart toggle
function toggleCart() {
  document.getElementById("cart-sidebar").classList.toggle("hidden");
}
document.getElementById("cart-icon").addEventListener("click", toggleCart);

// Hamburger toggle
document.getElementById("hamburger").addEventListener("click", () => {
  document.getElementById("nav-links").classList.toggle("active");
});
