const testimonials = document.querySelectorAll(".testimonial");
const dots = document.querySelectorAll(".dot");
let index = 0;

function showTestimonial(n) {
  testimonials.forEach((t, i) => {
    t.classList.toggle("active", i === n);
    dots[i].classList.toggle("active", i === n);
  });
}

function nextTestimonial() {
  index = (index + 1) % testimonials.length;
  showTestimonial(index);
}

let autoPlay = setInterval(nextTestimonial, 3000);

// Dot navigation
dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    clearInterval(autoPlay); 
    showTestimonial(i);
    index = i;
    autoPlay = setInterval(nextTestimonial, 300); 
  });
});
