// ---- FEATURE 1: Loop-rendered dynamic content ----

// Array of objects — this is our "data source" instead of writing HTML by hand.
// Each object MUST have a "name" property per the assignment spec.
const trendingItems = [
  { name: "Denim Overall Set", price: "Ksh 900", emoji: "👖" },
  { name: "Rainbow Windbreaker", price: "Ksh 1,200", emoji: "🌈" },
  { name: "Graphic Tee 3-Pack", price: "Ksh 350", emoji: "👕" },
  { name: "Puffer Vest", price: "Ksh 1,100", emoji: "🧥" }
];

function renderTrending() {
  const grid = document.getElementById("trending-grid");

  // forEach loops through every object in the array once each
  trendingItems.forEach(item => {
    const card = document.createElement("article");
    card.className = "card";

    // Using template literals to build the inner HTML for each card,
    // pulling values from the current "item" in the loop.
    card.innerHTML = `
      <div class="card-body">
        <h3>${item.emoji} ${item.name}</h3>
        <div class="price-row">
          <span class="price">From <strong>${item.price}</strong></span>
          <a href="#contact" class="btn-card">Order</a>
        </div>
      </div>
    `;

    grid.appendChild(card); // attach the new card into the page
  });
}
// ---- FEATURE 2 + 4: Add/remove elements + localStorage persistence ----

const wishlistInput = document.getElementById("wishlist-input");
const wishlistAddBtn = document.getElementById("wishlist-add-btn");
const wishlistList = document.getElementById("wishlist-list");

// Load any previously saved wishlist from localStorage.
// localStorage only stores strings, so we JSON.parse it back into an array.
// If nothing is saved yet, default to an empty array.
let wishlist = JSON.parse(localStorage.getItem("jkc_wishlist")) || [];

// Draws the wishlist array onto the page. Called after every add/remove
// so the visible list always matches the current array.
function renderWishlist() {
  wishlistList.innerHTML = ""; // clear old list before re-drawing

  wishlist.forEach((itemName, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = itemName;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "✕";
    removeBtn.addEventListener("click", () => {
      wishlist.splice(index, 1);   // remove this item from the array
      saveWishlist();               // update localStorage
      renderWishlist();             // redraw the list without it
    });

    li.appendChild(span);
    li.appendChild(removeBtn);
    wishlistList.appendChild(li);
  });
}

// Saves the current array into localStorage as a JSON string.
function saveWishlist() {
  localStorage.setItem("jkc_wishlist", JSON.stringify(wishlist));
}

wishlistAddBtn.addEventListener("click", () => {
  const value = wishlistInput.value.trim();
  if (value === "") return; // ignore empty submissions

  wishlist.push(value);
  saveWishlist();
  renderWishlist();
  wishlistInput.value = ""; // clear the input box after adding
});
// ---- FEATURE 3: Form handling with validation feedback ----

const orderForm = document.getElementById("order-form");
const orderFeedback = document.getElementById("order-feedback");

orderForm.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading (default form behaviour)

  // .value reads whatever the user typed into each input right now
  const name = document.getElementById("order-name").value.trim();
  const phone = document.getElementById("order-phone").value.trim();
  const item = document.getElementById("order-item").value.trim();

  // Simple manual validation — checking Kenyan-style phone format (10 digits, starts with 0)
  const phonePattern = /^0\d{9}$/;

  if (name === "" || item === "") {
    orderFeedback.textContent = "⚠️ Please fill in both your name and the item you want.";
    orderFeedback.className = "error";
    return;
  }

  if (!phonePattern.test(phone)) {
    orderFeedback.textContent = "⚠️ Please enter a valid phone number, e.g. 0712345678.";
    orderFeedback.className = "error";
    return;
  }

  // If we reach here, everything is valid
  orderFeedback.textContent = `✅ Thanks ${name}! We've noted your order for "${item}" and will WhatsApp you on ${phone} shortly.`;
  orderFeedback.className = "success";
  orderForm.reset(); // clears the form fields
});
// ---- FEATURE 5: Click-to-reveal banner ----

const bannerWrap = document.getElementById("banner-wrap");

bannerWrap.addEventListener("click", () => {
  // classList.toggle adds the class if missing, removes it if present
  bannerWrap.classList.toggle("revealed");
});
// ---- Run everything once the page is ready ----
document.addEventListener("DOMContentLoaded", () => {
  renderTrending();
  renderWishlist();
});