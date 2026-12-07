window.addEventListener("DOMContentLoaded", () => {
  // Display breakfast options
  document.querySelector("#skilletBtn").addEventListener("click", () => {
    Store.addItem({
      id: Date.now(),
      name: "Summit Skillet",
      image: "../media/images/potato-skillet.jpg",
      price: 14.49,
    });
    Store.displayOrder();
  });

  document.querySelector("#oatsBtn").addEventListener("click", () => {
    Store.addItem({
      id: Date.now(),
      name: "Alpine Oat Bowl",
      image: "../media/images/overnight-oats.jpg",
      price: 8.99,
    });
    Store.displayOrder();
  });

  document.querySelector("#sausageSandBtn").addEventListener("click", () => {
    Store.addItem({
      id: Date.now(),
      name: "Patrol Sandwich",
      image: "../media/images/Sausage-and-Egg-Sandwich.jpg",
      price: 8.79,
    });
    Store.displayOrder();
  });

  document.querySelector("#pancakeBtn").addEventListener("click", () => {
    Store.addItem({
      id: Date.now(),
      name: "Snowdrift Pancakes",
      image: "../media/images/pancakes.jpg",
      price: 11.29,
    });
    Store.displayOrder();
  });

  // Display lunch options
  document.querySelector("#meltBtn").addEventListener("click", () => {
    Store.addItem({
      id: Date.now(),
      name: "Mountain Melt",
      image: "../media/images/grilled-sourdough-sandwich.jpg",
      price: 12.99,
    });
    Store.displayOrder();
  });

  document.querySelector("#chiliBtn").addEventListener("click", () => {
    Store.addItem({
      id: Date.now(),
      name: "Trailhead Chili Bowl",
      image: "../media/images/chili-bowl.png",
      price: 11.99,
    });
    Store.displayOrder();
  });

  document.querySelector("#wrapBtn").addEventListener("click", () => {
    Store.addItem({
      id: Date.now(),
      name: "Nordic Veggie Wrap",
      image: "../media/images/veggie-wrap.jpg",
      price: 11.29,
    });
    Store.displayOrder();
  });

  document.querySelector("#burgerBtn").addEventListener("click", () => {
    Store.addItem({
      id: Date.now(),
      name: "Liftline Burger",
      image: "../media/images/burger.jpg",
      price: 14.79,
    });
    Store.displayOrder();
  });

  // Display beverage options
  document.querySelector("#latteBtn").addEventListener("click", () => {
    Store.addItem({
      id: Date.now(),
      name: "Lodge Latte",
      image: "../media/images/latte.jpg",
      price: 5.49,
    });
    Store.displayOrder();
  });

  document.querySelector("#teaBtn").addEventListener("click", () => {
    Store.addItem({
      id: Date.now(),
      name: "Frosted Forest Tea",
      image: "../media/images/herbal-tea.jpg",
      price: 3.79,
    });
    Store.displayOrder();
  });

  document.querySelector("#mochaBtn").addEventListener("click", () => {
    Store.addItem({
      id: Date.now(),
      name: "Campfire Mocha",
      image: "../media/images/mocha.jpg",
      price: 5.79,
    });
    Store.displayOrder();
  });

  document.querySelector("#smoothieBtn").addEventListener("click", () => {
    Store.addItem({
      id: Date.now(),
      name: "Icy Peak Smoothie",
      image: "../media/images/blueberry-smoothie.jpg",
      price: 6.49,
    });
    Store.displayOrder();
  });
});
