// ═══════════════════════════════════════════════════════════════════════════
// HEADER NAVIGATION
// ═══════════════════════════════════════════════════════════════════════════

// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener('click', () => {
    mobileMenuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenuToggle?.classList.remove('active');
    navMenu?.classList.remove('active');
  });
});

// Header scroll effect
const header = document.querySelector('.header-nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header?.classList.add('scrolled');
  } else {
    header?.classList.remove('scrolled');
  }
});

// Active link highlighting based on scroll position
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function highlightActiveSection() {
  const scrollY = window.pageYOffset;

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', highlightActiveSection);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const headerHeight = header?.offsetHeight || 70;
      const targetPosition = target.offsetTop - headerHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ═══════════════════════════════════════════════════════════════════════════
// CUSTOM CURSOR
// ═══════════════════════════════════════════════════════════════════════════

// Custom Cursor Animation
const cur = document.getElementById('cur');
const ring = document.getElementById('curRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', (e) => {
  mx = e.clientX;
  my = e.clientY;
});

(function animate() {
  cur.style.left = mx + 'px';
  cur.style.top = my + 'px';
  
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  
  requestAnimationFrame(animate);
})();

// Reveal Animation on Scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.07 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Achievement Modal Functionality
const modal = document.getElementById('achievementModal');
const modalTitle = document.getElementById('modalTitle');
const modalGallery = document.getElementById('modalGallery');
const modalDesc = document.getElementById('modalDesc');
const closeBtn = document.querySelector('.modal-close');

// Open modal when achievement card is clicked
document.querySelectorAll('.ach-card').forEach(card => {
  card.addEventListener('click', function() {
    const title = this.querySelector('.ach-card-title').textContent;
    const description = this.getAttribute('data-description') || 'No description available.';
    const photosString = this.getAttribute('data-photos') || '';
    
    // Split the comma-separated photo filenames
    const photoFiles = photosString.split(',').map(file => file.trim()).filter(file => file);
    
    // Set title and description
    modalTitle.textContent = title;
    modalDesc.textContent = description;
    
    // Clear previous images
    modalGallery.innerHTML = '';
    
    // Add images from data-photos attribute
    if (photoFiles.length > 0) {
      photoFiles.forEach(filename => {
        const img = document.createElement('img');
        img.src = filename;  // Uses the filename directly (can be URL or local file)
        img.alt = title;
        img.onerror = function() {
          // Fallback if image doesn't exist
          this.src = 'https://via.placeholder.com/400x300/333/FFD700?text=' + encodeURIComponent(title.substring(0, 20));
        };
        modalGallery.appendChild(img);
      });
    } else {
      // If no photos specified, show placeholder
      for (let i = 0; i < 3; i++) {
        const img = document.createElement('img');
        img.src = 'https://via.placeholder.com/400x300/333/FFD700?text=Photo+' + (i + 1);
        img.alt = title;
        modalGallery.appendChild(img);
      }
    }
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  });
});

// Close modal when X is clicked
closeBtn.addEventListener('click', function() {
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
});

// Close modal when clicking outside of it
window.addEventListener('click', function(event) {
  if (event.target === modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape' && modal.style.display === 'block') {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
});
