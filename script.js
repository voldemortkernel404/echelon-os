const revealItems = document.querySelectorAll("[data-reveal]");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 70, 280)}ms`;
  revealObserver.observe(item);
});

const header = document.querySelector(".site-header");

window.addEventListener(
  "scroll",
  () => {
    const lift = Math.min(window.scrollY / 500, 1);
    header.style.boxShadow = `0 18px 46px rgba(0, 102, 204, ${lift * 0.22})`;
  },
  { passive: true }
);
