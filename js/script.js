// main script for inkwell business club
// used on all pages, so every part first checks if its element exists

// ---------- dark mode ----------
const themeBtn = document.getElementById("themeBtn");

// load saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeBtn.innerHTML = "&#9728;&#65039;";
}

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    themeBtn.innerHTML = "&#9728;&#65039;";
  } else {
    localStorage.setItem("theme", "light");
    themeBtn.innerHTML = "&#127769;";
  }
});


// ---------- mobile menu ----------
// close the menu after clicking a link
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navToggle.checked = false;
  });
});

// open menu with enter key on the hamburger
const hamburger = document.querySelector(".hamburger");
hamburger.addEventListener("keydown", function (e) {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    navToggle.checked = !navToggle.checked;
  }
});


// ---------- navbar shadow + back to top ----------
const header = document.querySelector(".site-header");
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

  if (window.scrollY > 400) {
    topBtn.classList.add("show");
  } else {
    topBtn.classList.remove("show");
  }
});

topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


// ---------- footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();


// ---------- show elements on scroll ----------
const revealItems = document.querySelectorAll(".card, .note, .cta-band, .timeline li, .section-title");

revealItems.forEach(function (item) {
  item.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealItems.forEach(function (item) {
  revealObserver.observe(item);
});


// ---------- number counters (home page) ----------
const counters = document.querySelectorAll(".stat-number");

function runCounter(el) {
  const target = Number(el.dataset.target);
  const suffix = el.dataset.suffix || "";
  let current = 0;
  const step = Math.ceil(target / 60);

  const timer = setInterval(function () {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = current.toLocaleString("en-IN") + suffix;
  }, 25);
}

if (counters.length > 0) {
  const counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        runCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function (c) {
    counterObserver.observe(c);
  });
}


// ---------- countdown (events page) ----------
const countdown = document.getElementById("countdown");

if (countdown) {
  const eventTime = new Date(countdown.dataset.date).getTime();

  function updateCountdown() {
    let diff = eventTime - Date.now();

    if (diff <= 0) {
      countdown.querySelector(".count-boxes").innerHTML = "<p>The event has started!</p>";
      clearInterval(cdTimer);
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    // add a 0 in front of single digits
    document.getElementById("cdDays").textContent = String(days).padStart(2, "0");
    document.getElementById("cdHours").textContent = String(hours).padStart(2, "0");
    document.getElementById("cdMins").textContent = String(mins).padStart(2, "0");
    document.getElementById("cdSecs").textContent = String(secs).padStart(2, "0");
  }

  updateCountdown();
  const cdTimer = setInterval(updateCountdown, 1000);
}


// ---------- reserve seat buttons (events page) ----------
const reserveBtns = document.querySelectorAll(".reserve-btn");

reserveBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const card = btn.closest(".event-card");
    const seatCount = card.querySelector(".seat-count");
    const eventName = card.querySelector("h3").firstChild.textContent.trim();
    let seats = Number(seatCount.textContent);

    if (btn.classList.contains("reserved")) {
      // cancel the booking
      seats++;
      btn.classList.remove("reserved");
      btn.textContent = "Reserve a seat";
      alert("Your seat for " + eventName + " has been cancelled.");
    } else {
      if (seats === 0) {
        alert("Sorry, this event is full.");
        return;
      }
      seats--;
      btn.classList.add("reserved");
      btn.textContent = "Reserved \u2713 (click to cancel)";
      alert("Seat reserved for " + eventName + "! See you there.");
    }

    seatCount.textContent = seats;
  });
});


// ---------- gallery filter ----------
const filterBtns = document.querySelectorAll(".chip");
const galleryItems = document.querySelectorAll(".gallery-item");

filterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    // move the active style to the clicked button
    filterBtns.forEach(function (b) {
      b.classList.remove("active");
    });
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    galleryItems.forEach(function (item) {
      if (filter === "all" || item.dataset.category === filter) {
        item.classList.remove("hide");
      } else {
        item.classList.add("hide");
      }
    });
  });
});


// ---------- gallery lightbox ----------
const lightbox = document.getElementById("lightbox");

if (lightbox) {
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  galleryItems.forEach(function (item) {
    item.addEventListener("click", function () {
      const img = item.querySelector("img");
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = item.querySelector("figcaption").textContent;
      lightbox.classList.add("open");
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("open");
  }

  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);

  // close when clicking outside the image
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // close with escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeLightbox();
    }
  });
}


// ---------- choose plan buttons (join page) ----------
const planBtns = document.querySelectorAll(".choose-plan");
const planSelect = document.getElementById("plan");

planBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    planSelect.value = btn.dataset.plan;
    document.getElementById("joinForm").scrollIntoView({ behavior: "smooth" });
    document.getElementById("name").focus({ preventScroll: true });
  });
});


// ---------- form validation (join page) ----------
const joinForm = document.getElementById("joinForm");

if (joinForm) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const businessInput = document.getElementById("business");
  const charCount = document.getElementById("charCount");
  const successMsg = document.getElementById("successMsg");

  // live character count
  businessInput.addEventListener("input", function () {
    charCount.textContent = businessInput.value.length;
  });

  function showError(input, errorId, message) {
    document.getElementById(errorId).textContent = message;
    if (message) {
      input.classList.add("invalid");
    } else {
      input.classList.remove("invalid");
    }
  }

  joinForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let valid = true;
    successMsg.textContent = "";

    // name check
    const name = nameInput.value.trim();
    if (name.length < 3) {
      showError(nameInput, "nameError", "Please enter your full name (at least 3 letters).");
      valid = false;
    } else if (!/^[a-zA-Z\s]+$/.test(name)) {
      showError(nameInput, "nameError", "Name can only have letters and spaces.");
      valid = false;
    } else {
      showError(nameInput, "nameError", "");
    }

    // email check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      showError(emailInput, "emailError", "Please enter a valid email address.");
      valid = false;
    } else {
      showError(emailInput, "emailError", "");
    }

    // business description check
    if (businessInput.value.trim().length < 10) {
      showError(businessInput, "businessError", "Tell us a little more (at least 10 characters).");
      valid = false;
    } else {
      showError(businessInput, "businessError", "");
    }

    if (valid) {
      const planName = planSelect.options[planSelect.selectedIndex].text;
      successMsg.textContent = "Thanks " + name.split(" ")[0] + "! Your application for the " + planName + " plan has been received.";
      alert("Application sent successfully!");
      joinForm.reset();
      charCount.textContent = "0";
    }
  });
}
