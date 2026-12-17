/* Site interactions — guarded so optional elements never stop other scripts. */
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");
if (menuBtn && navbar) {
  menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("open");
    const icon = menuBtn.querySelector("i");
    if (icon) {
      icon.classList.toggle("fa-bars", !navbar.classList.contains("open"));
      icon.classList.toggle("fa-xmark", navbar.classList.contains("open"));
    }
    menuBtn.setAttribute("aria-expanded", String(navbar.classList.contains("open")));
  });
  navbar.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navbar.classList.remove("open");
    const icon = menuBtn.querySelector("i");
    if (icon) { icon.classList.remove("fa-xmark"); icon.classList.add("fa-bars"); }
    menuBtn.setAttribute("aria-expanded", "false");
  }));
}
const header = document.getElementById("header");
if (header) window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 50), {passive:true});
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar a");
if (sections.length && navLinks.length) window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const top = section.offsetTop - 150;
    if (window.scrollY >= top && window.scrollY < top + section.offsetHeight) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}, {passive:true});
const testimonials = document.querySelectorAll(".testimonial");
const prevBtn = document.getElementById("prevTestimonial");
const nextBtn = document.getElementById("nextTestimonial");
let currentTestimonial = 0;
function showTestimonial(index) {
  if (!testimonials.length) return;
  testimonials.forEach(item => item.classList.remove("active"));
  testimonials[index].classList.add("active");
}
if (testimonials.length > 1 && prevBtn && nextBtn) {
  nextBtn.addEventListener("click", () => { currentTestimonial = (currentTestimonial + 1) % testimonials.length; showTestimonial(currentTestimonial); });
  prevBtn.addEventListener("click", () => { currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length; showTestimonial(currentTestimonial); });
}
const backToTop = document.getElementById("backToTop");
if (backToTop) {
  window.addEventListener("scroll", () => backToTop.classList.toggle("show", window.scrollY > 500), {passive:true});
  backToTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));
}
if ("IntersectionObserver" in window) {
  const reveal = document.querySelectorAll(".service-card, .project-card, .process-item, .about-content");
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.style.opacity = "1"; entry.target.style.transform = "translateY(0)"; observer.unobserve(entry.target); }
  }), {threshold:0.1});
  reveal.forEach(el => { el.style.opacity = "0"; el.style.transform = "translateY(25px)"; el.style.transition = "opacity 0.7s ease, transform 0.7s ease"; observer.observe(el); });
}
