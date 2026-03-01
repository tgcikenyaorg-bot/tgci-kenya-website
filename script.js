// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href'))
      .scrollIntoView({ behavior: 'smooth' });
  });
});

// Fake form submission
document.querySelector('.contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Thank you! Your message has been received.');
  this.reset();
});

// Load live humanitarian health images (Africa-focused)
const gallery = document.getElementById("image-gallery");

const imageUrls = [
  "https://images.unsplash.com/photo-1584515933487-779824d29309",
  "https://images.unsplash.com/photo-1581594549595-35f6edc7b762",
  "https://images.unsplash.com/photo-1603398938378-e54eab446dde",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
  "https://images.unsplash.com/photo-1576765608866-5b51046452be",
  "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb"
];

imageUrls.forEach(url => {
  const img = document.createElement("img");
  img.src = url + "?auto=format&fit=crop&w=800&q=60";
  img.alt = "Community health and humanitarian work in Africa";
  gallery.appendChild(img);
});