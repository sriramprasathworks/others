// EYELOOK website interactions
(() => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "×" : "☰";
    });
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Customer reviews are stored in this browser using localStorage.
  // For shared reviews across devices, connect this form to a server/database.
  const STORAGE_KEY = "eyelook_customer_reviews_v1";
  const reviewForm = document.getElementById("reviewForm");
  const reviewList = document.getElementById("reviewList");
  const reviewCount = document.getElementById("reviewCount");

  function loadReviews() {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }

  function renderReviews() {
    const reviews = loadReviews();
    reviewCount.textContent = reviews.length;
    reviewList.replaceChildren();

    if (!reviews.length) {
      const empty = document.createElement("div");
      empty.className = "review-empty";
      empty.textContent = "No customer reviews have been added yet. Be the first to share your experience.";
      reviewList.appendChild(empty);
      return;
    }

    reviews.slice().reverse().forEach(review => {
      const card = document.createElement("article");
      card.className = "review-item";

      const stars = document.createElement("div");
      stars.className = "stars";
      stars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

      const name = document.createElement("strong");
      name.textContent = review.name;

      const message = document.createElement("p");
      message.textContent = review.text;

      card.append(stars, name, message);
      reviewList.appendChild(card);
    });
  }

  if (reviewForm) {
    reviewForm.addEventListener("submit", event => {
      event.preventDefault();
      const name = document.getElementById("reviewName").value.trim();
      const rating = Number(document.getElementById("reviewRating").value);
      const text = document.getElementById("reviewText").value.trim();

      if (!name || !text || rating < 1 || rating > 5) return;

      const reviews = loadReviews();
      reviews.push({
        name: name.slice(0, 50),
        rating,
        text: text.slice(0, 500),
        createdAt: new Date().toISOString()
      });

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
        reviewForm.reset();
        renderReviews();
      } catch {
        alert("This browser could not save the review. Please check browser storage settings.");
      }
    });
  }

  renderReviews();
})();


// Simple quote request: name, contact number, service and description only.
(() => {
  const enquiryForm = document.getElementById("enquiryForm");
  if (!enquiryForm) return;

  enquiryForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const service = document.getElementById("requestedService").value;
    const description = document.getElementById("projectDetails").value.trim();

    if (!name || !phone || !service || !description) {
      enquiryForm.reportValidity();
      return;
    }

    const message = [
      "Hello EYELOOK, I would like to request a quote.",
      "",
      `Name: ${name}`,
      `Contact number: ${phone}`,
      `Service needed: ${service}`,
      `Description: ${description}`
    ].join("\n");

    const whatsappUrl = "https://wa.me/919444070889?text=" + encodeURIComponent(message);
    window.open(whatsappUrl, "_blank", "noopener");
  });
})();
