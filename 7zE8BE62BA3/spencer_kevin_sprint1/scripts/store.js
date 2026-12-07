// we decided this cafe is in sweeden and this is their tax rate
const hst = 0.15;

class Store {
  // Add item to the order
  static addItem(item) {
    let order = Store.getOrder();
    order.push(item);
    localStorage.setItem("order", JSON.stringify(order));
  }

  // Retrieve the full order
  static getOrder() {
    let order;
    if (localStorage.getItem("order") === null) {
      order = [];
    } else {
      order = JSON.parse(localStorage.getItem("order"));
    }
    return order;
  }

  // Display all items
  static displayOrder() {
    let order = Store.getOrder();
    order.forEach((element) => {
      Store.addItemToPage(element);
    });

    Store.updateTotal();
  }

  // Render item to page
  static addItemToPage(item) {
    const container = document.querySelector("#checkoutBox");

    const itemDiv = document.createElement("div");
    itemDiv.classList.add("order-item");

    itemDiv.innerHTML = `<div class="checkoutItem">
      <span class="itemPic"><img src="${item.image}" width="120"/></span>
      <strong><span class="itemName"><p>${item.name}</p></span></strong>
      <span class="itemPrice"><p>Price: $${item.price}</p></span>
      <button class="delete-btn" data-id="${item.id}">X</button>
      <br/><br/><br/><br/><hr class="hr"/>
      </div>
    `;

    container.appendChild(itemDiv);

    // Handle delete
    itemDiv.querySelector(".delete-btn").addEventListener("click", function () {
      Store.removeItem(this.dataset.id);
    });
  }

  // Remove unwanted item
  static removeItem(id) {
    let order = Store.getOrder();
    order = order.filter((item) => item.id !== parseInt(id));
    localStorage.setItem("order", JSON.stringify(order));

    // Refresh display
    document.querySelector("#checkoutBox").innerHTML = "";
    Store.displayOrder();
  }

  // Create the get total/cehckout buttons
  static updateTotal() {
    const main = document.querySelector("main");

    const existing = document.querySelector("#orderControls");
    if (existing) existing.remove();

    const controls = document.createElement("div");
    controls.id = "orderControls";
    controls.innerHTML = `
    <div class="checkoutControls">
      <button class="total" id="getTotalBtn">Get Total</button>
      <div id="totalDisplay"></div>
      <button class="checkout" id="checkoutBtn">Checkout</button>
    </div>
  `;

    main.appendChild(controls);

    // Determine total based on items ordered
    document.querySelector("#getTotalBtn").addEventListener("click", () => {
      const order = Store.getOrder();
      const total = order
        .reduce((sum, item) => (sum + item.price) * hst + (sum + item.price), 0)
        .toFixed(2);
      document.querySelector(
        "#totalDisplay"
      ).innerHTML = `<p><strong>Total:</strong> $${total}</p>`;
    });

    // Check to make sure order is not empty when hitting checked out
    document.querySelector("#checkoutBtn").addEventListener("click", () => {
      const order = Store.getOrder();
      if (order.length === 0) {
        alert("Your order is empty.");
        return;
      }

      // Show alert letting cuttomer know order is placed
      alert("Thank you for your order!");
      localStorage.removeItem("order");
      document.querySelector("#checkoutBox").innerHTML = "";
      document.querySelector("#totalDisplay").innerHTML = "";
    });
  }
}

window.addEventListener("DOMContentLoaded", () => {
  // If statement there so get total/checkout buttons do not appear in menu.html
  if (window.location.pathname.includes("order.html")) {
    Store.displayOrder();
  }
});
