window.addEventListener("DOMContentLoaded", function () {
  // Function for cycling through reviews
  let review = document.querySelector("#reviews");
  let p = document.createElement("p");
  review.appendChild(p);

  let currentIndex = 0;
  function cycleReviews() {
    p.innerHTML = `<quote>${reviews[currentIndex]}</quote>`;

    if (currentIndex === reviews.length - 1) {
      currentIndex = 0;
    } else {
      currentIndex++;
    }
  }

  cycleReviews();

  setInterval(cycleReviews, 10000);
});
