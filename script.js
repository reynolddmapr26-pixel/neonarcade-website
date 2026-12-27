// ===== NeonArcade cart: add, change and remove items =====
let cart = {};   // example: { "Vortex RTX Tower": { price: 1499, qty: 2 } }

function loadCart() {
  try { cart = JSON.parse(localStorage.getItem("neonCart")) || {}; } catch (e) {}
}
function saveCart() {
  try { localStorage.setItem("neonCart", JSON.stringify(cart)); } catch (e) {}
  showCart();
}

// The cart panel (a pop-up window)
const panel = document.createElement("dialog");
panel.className = "cart-panel";
panel.innerHTML = '<h2>Your Cart</h2><ul></ul><p class="price"></p>' +
  '<button class="btn ghost empty" type="button">Empty Cart</button> ' +
  '<button class="btn close" type="button">Close</button>';
document.body.appendChild(panel);

// Make one small button for the panel
function makeButton(text, label, action) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "btn ghost";
  b.textContent = text;
  b.setAttribute("aria-label", label);
  b.addEventListener("click", action);
  return b;
}

// Change the quantity of one item; 0 removes it
function setQty(name, qty) {
  if (qty < 1) delete cart[name];
  else cart[name].qty = qty;
  saveCart();
}

// Update the number on the icon and the list in the panel
function showCart() {
  let count = 0, total = 0;
  const list = panel.querySelector("ul");
  list.textContent = "";

  Object.keys(cart).forEach(function (name) {
    const item = cart[name];
    count += item.qty;
    total += item.qty * item.price;

    const row = document.createElement("li");
    const info = document.createElement("span");
    info.textContent = name + " ($" + item.price + ") × " + item.qty;
    row.append(info,
      makeButton("−", "Remove one " + name, function () { setQty(name, item.qty - 1); }),
      makeButton("+", "Add one " + name, function () { setQty(name, item.qty + 1); }),
      makeButton("Remove", "Remove " + name, function () { setQty(name, 0); }));
    list.appendChild(row);
  });

  if (count === 0) list.innerHTML = "<li>Your cart is empty.</li>";
  panel.querySelector(".price").textContent = "Total: $" + total;
  document.getElementById("cart-count").textContent = count;
}

// "Add to Cart" buttons read the name and price from their product card
document.querySelectorAll(".add-cart").forEach(function (button) {
  button.addEventListener("click", function () {
    const card = button.closest(".product");
    const name = card.querySelector("h3").textContent;
    const price = parseInt(card.querySelector(".price").textContent.replace("$", ""), 10);
    if (!cart[name]) cart[name] = { price: price, qty: 0 };
    cart[name].price = price;
    cart[name].qty += 1;
    saveCart();
  });
});

document.getElementById("cart").addEventListener("click", function () { panel.showModal(); });
panel.querySelector(".close").addEventListener("click", function () { panel.close(); });
panel.querySelector(".empty").addEventListener("click", function () { cart = {}; saveCart(); });

// Keep the number correct when you use the Back button
window.addEventListener("pageshow", function () { loadCart(); showCart(); });

loadCart();
showCart();
