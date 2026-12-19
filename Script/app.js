// ─── Page Transition ──────────────────────────────────────
const ptOverlay = document.getElementById("page-transition");

// Reveal: slide overlay up off screen once the page is fully loaded
if (ptOverlay) {
  window.addEventListener("load", () => {
    setTimeout(() => {
      requestAnimationFrame(() => {
        ptOverlay.style.transform = "translateY(-100%)";
        // Start hero tagline animations only after overlay finishes sliding up
        ptOverlay.addEventListener(
          "transitionend",
          () => {
            const taglines = document.querySelector(".hero-taglines");
            if (taglines) taglines.classList.add("animate");
            const socials = document.querySelector(".hero-socials");
            if (socials) {
              socials.classList.add("animate");
              // Release the entrance animation once it finishes so hover
              // transitions on the icons aren't pinned by its forwards fill
              setTimeout(() => socials.classList.add("settled"), 1700);
            }
          },
          { once: true },
        );
      });
    }, 200);
  });
}

// Cover the screen, then navigate to url
function navigateTo(url) {
  if (!ptOverlay) {
    window.location.href = url;
    return;
  }
  // Instantly reposition overlay just above the screen (no animation)
  ptOverlay.style.transition = "none";
  ptOverlay.style.transform = "translateY(-100%)";
  void ptOverlay.offsetWidth; // force reflow
  // Slide down to cover
  ptOverlay.style.transition = "";
  ptOverlay.style.transform = "translateY(0)";
  // Navigate once covered (with fallback timeout)
  let done = false;
  const go = () => {
    if (!done) {
      done = true;
      window.location.href = url;
    }
  };
  ptOverlay.addEventListener("transitionend", go, { once: true });
  setTimeout(go, 700);
}

// Cover screen, open link in new tab, then reveal again
function navigateToNewTab(url) {
  // Open immediately — must be synchronous within the user gesture or
  // Safari's popup blocker will suppress it
  window.open(url, "_blank", "noopener,noreferrer");

  // Skip animation on touch devices — returning to the page via back button
  // leaves the overlay covering the screen on mobile Safari
  const isTouchDevice = navigator.maxTouchPoints > 0;
  if (!ptOverlay || isTouchDevice) return;

  // Animate overlay independently of the tab open (desktop only)
  ptOverlay.style.transition = "none";
  ptOverlay.style.transform = "translateY(-100%)";
  void ptOverlay.offsetWidth;
  ptOverlay.style.transition = "";
  ptOverlay.style.transform = "translateY(0)";

  const reveal = () => {
    ptOverlay.style.transform = "translateY(-100%)";
  };
  ptOverlay.addEventListener("transitionend", reveal, { once: true });
  setTimeout(reveal, 700);
}

// Intercept <a> clicks so they use the transition too
document.addEventListener("click", (e) => {
  const link = e.target.closest("a[href]");
  if (!link) return;
  const href = link.getAttribute("href");
  if (!href || href.startsWith("#") || href.startsWith("mailto")) return;
  // Downloads never leave the page, so covering it would leave it black.
  // Ctrl/Cmd/Shift/middle clicks are the browser's to handle as well.
  if (link.hasAttribute("download") || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;

  const isNewTab = link.target === "_blank" || /^https?:\/\//.test(href);
  e.preventDefault();

  if (isNewTab) {
    navigateToNewTab(href);
  } else {
    navigateTo(href);
  }
});

// About Me: stacked photo cards. Click / tap / Enter swipes the top
// card off (alternating left and right) and brings the next one up.
const photoStack = document.getElementById("photo-stack");
const photoCards = document.querySelectorAll(".photo-card");
if (photoStack && photoCards.length) {
  const total = photoCards.length;
  const counter = document.getElementById("photo-stack-count");
  let active = 0;
  let swipeRight = true;
  let busy = false;

  function updatePositions() {
    photoCards.forEach((card, i) => {
      card.dataset.pos = (i - active + total) % total;
    });
    if (counter) counter.textContent = `${active + 1} / ${total}`;
  }

  function swipeNext() {
    if (busy || total < 2) return;
    busy = true;
    const card = photoCards[active];
    const dir = swipeRight ? "swipe-right" : "swipe-left";
    swipeRight = !swipeRight;
    card.classList.add(dir);
    setTimeout(() => {
      card.classList.remove(dir);
      active = (active + 1) % total;
      updatePositions();
      busy = false;
    }, 450);
  }

  updatePositions();
  photoStack.addEventListener("click", swipeNext);
  photoStack.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      swipeNext();
    }
  });
}

// Scroll reveal,trigger animations when sections enter the viewport
const revealEls = document.querySelectorAll(
  ".reveal, .reveal-left, .reveal-right",
);
if (revealEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  revealEls.forEach((el) => observer.observe(el));
}

// Auto-update copyright year
const yearEl = document.getElementById("footer-year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Show the sidebar (called when hamburger menu icon is clicked)
function showSidebar() {
  const sideBar = document.querySelector(".sideBar");
  sideBar.style.display = "flex";

  if (window.innerWidth <= 600) {
    document.body.style.overflowY = "hidden";
  }
}

// Hide the sidebar (called when close button is clicked)
function hideSidebar() {
  const sideBar = document.querySelector(".sideBar");
  sideBar.style.display = "none";

  document.body.style.overflowY = "visible";
}

// ─── Back to top ──────────────────────────────────────────
const toTop = document.getElementById("to-top");
if (toTop) {
  const ring = toTop.querySelector(".progress");
  const circumference = 2 * Math.PI * 22; // r = 22 in the SVG
  if (ring) ring.style.strokeDasharray = circumference;

  const update = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    toTop.classList.toggle("visible", y > window.innerHeight * 0.6);
    if (ring) ring.style.strokeDashoffset = circumference * (1 - (max > 0 ? Math.min(1, y / max) : 0));
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();

  toTop.addEventListener("click", () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    toTop.blur();
  });
}

// ─── Contact: Formspree form, character count, cursor light ─
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  const btn = document.getElementById("form-submit-btn");
  const btnLabel = btn.querySelector(".btn-label");
  const status = document.getElementById("form-status");
  const message = contactForm.querySelector("textarea");
  const count = document.getElementById("contact-count");
  const sent = document.getElementById("contact-sent");
  const maxChars = Number(message.getAttribute("maxlength")) || 0;

  const updateCount = () => {
    if (!count || !maxChars) return;
    count.textContent = `${message.value.length} / ${maxChars}`;
    count.classList.toggle("near", message.value.length > maxChars * 0.9);
  };
  message.addEventListener("input", updateCount);
  updateCount();

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    btn.disabled = true;
    btn.classList.add("sending");
    btnLabel.textContent = "Sending…";
    status.textContent = "";
    status.className = "form-status";

    try {
      const res = await fetch("https://formspree.io/f/xdaydgwn", {
        method: "POST",
        body: new FormData(contactForm),
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        // swap the form for the "sent" panel
        contactForm.reset();
        updateCount();
        contactForm.hidden = true;
        sent.hidden = false;
        document.getElementById("contact-again").focus({ preventScroll: true });
      } else {
        const data = await res.json().catch(() => ({}));
        status.textContent =
          data?.errors?.[0]?.message ||
          "Something went wrong. Please try again.";
        status.className = "form-status error";
      }
    } catch {
      status.textContent = "Network error. Please try again.";
      status.className = "form-status error";
    } finally {
      btn.disabled = false;
      btn.classList.remove("sending");
      btnLabel.textContent = "Send Message";
    }
  });

  document.getElementById("contact-again").addEventListener("click", () => {
    sent.hidden = true;
    contactForm.hidden = false;
    contactForm.querySelector("input").focus();
  });

  // Soft light on the card that follows the cursor
  const contactCard = document.getElementById("contact-card");
  if (contactCard) {
    contactCard.addEventListener("pointermove", (e) => {
      const r = contactCard.getBoundingClientRect();
      contactCard.style.setProperty("--mx", `${e.clientX - r.left}px`);
      contactCard.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  }
}

// Local time in Arlington, and how far that is from the visitor's clock
const contactClock = document.getElementById("contact-clock");
if (contactClock) {
  const central = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    hour: "numeric",
    minute: "2-digit",
  });

  const tick = () => {
    const now = new Date();
    const there = new Date(now.toLocaleString("en-US", { timeZone: "America/Chicago" }));
    const here = new Date(now.toLocaleString("en-US"));
    const mins = Math.round((there - here) / 60000);
    const hours = Math.abs(mins) / 60;
    const amount = Number.isInteger(hours) ? `${hours} hr` : `${hours.toFixed(1)} hr`;
    const relative =
      mins === 0 ? "same time zone as you" : `${amount} ${mins > 0 ? "ahead of" : "behind"} you`;
    contactClock.innerHTML = `${central.format(now)} CT <span class="contact-clock-diff">· ${relative}</span>`;
  };

  tick();
  setInterval(tick, 30000);
}
