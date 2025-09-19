// Portfolio data
const portfolioData = {
  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      category: "web",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
      description: "Full-stack e-commerce solution with React and Node.js",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"]
    },
    {
      id: 2,
      title: "Mobile Banking App",
      category: "mobile",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop",
      description: "Secure mobile banking application with biometric authentication",
      technologies: ["React Native", "Firebase", "Biometrics"]
    },
    {
      id: 3,
      title: "Design System",
      category: "design",
      image: "https://images.unsplash.com/photo-1541462608143-67571c6738dd?w=400&h=300&fit=crop",
      description: "Comprehensive design system for enterprise applications",
      technologies: ["Figma", "Storybook", "CSS Variables"]
    },
    {
      id: 4,
      title: "Dashboard Analytics",
      category: "web",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
      description: "Real-time analytics dashboard with data visualization",
      technologies: ["Vue.js", "D3.js", "Python", "PostgreSQL"]
    },
    {
      id: 5,
      title: "Fitness Tracking App",
      category: "mobile",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
      description: "Comprehensive fitness tracking with AI recommendations",
      technologies: ["Flutter", "TensorFlow", "Cloud Functions"]
    },
    {
      id: 6,
      title: "Brand Identity",
      category: "design",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
      description: "Complete brand identity redesign for tech startup",
      technologies: ["Adobe Creative Suite", "Brand Strategy"]
    }
  ]
};

// Global variables
let currentFilter = 'all';

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

// Initialize application
function initializeApp() {
  setupNavigation();
  setupTypingAnimation();
  setupTabs();
  setupSkillBars();
  setupPortfolio();
  setupContactForm();
  setupScrollEffects();
  setupModal();
  
  // Add smooth scrolling to navigation links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      scrollToSection(targetId);
      
      // Close mobile menu if open
      const navMenu = document.getElementById('nav-menu');
      const hamburger = document.getElementById('hamburger');
      if (navMenu && hamburger) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
      }
    });
  });
}

// Navigation functionality
function setupNavigation() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function() {
      navMenu.classList.toggle('active');
      hamburger.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
      if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
      }
    });
  }
}

// Typing animation
function setupTypingAnimation() {
  const texts = ['Primordial Developer', 'Full-Stack Engineer', 'UI/UX Designer', 'Problem Solver'];
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingElement = document.getElementById('typing-text');
  
  if (!typingElement) return;
  
  function typeWriter() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
      typingElement.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
    }
    
    let typeSpeed = isDeleting ? 100 : 150;
    
    if (!isDeleting && charIndex === currentText.length) {
      typeSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      typeSpeed = 500;
    }
    
    setTimeout(typeWriter, typeSpeed);
  }
  
  typeWriter();
}

// Tab functionality - FIXED
function setupTabs() {
  const tabButtons = document.querySelectorAll('.tab-button');
  const tabPanes = document.querySelectorAll('.tab-pane');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', function() {
      const targetTab = this.getAttribute('data-tab');
      
      // Remove active class from all buttons and panes
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabPanes.forEach(pane => pane.classList.remove('active'));
      
      // Add active class to clicked button and corresponding pane
      this.classList.add('active');
      const targetPane = document.getElementById(targetTab);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });
}

// Skill bars animation
function setupSkillBars() {
  const skillBars = document.querySelectorAll('.skill-progress');
  
  const animateSkillBars = () => {
    skillBars.forEach(bar => {
      const width = bar.getAttribute('data-width');
      if (width) {
        setTimeout(() => {
          bar.style.width = width + '%';
        }, 300);
      }
    });
  };
  
  // Intersection Observer for skill bars
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateSkillBars();
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  const skillsSection = document.getElementById('skills');
  if (skillsSection) {
    skillObserver.observe(skillsSection);
  }
}

// Portfolio functionality - FIXED
function setupPortfolio() {
  renderPortfolioItems();
  setupPortfolioFilters();
}

function renderPortfolioItems() {
  const portfolioGrid = document.getElementById('portfolio-grid');
  if (!portfolioGrid) return;
  
  portfolioGrid.innerHTML = portfolioData.projects.map(project => `
    <div class="portfolio-item" data-category="${project.category}" onclick="openModal(${project.id})">
      <div class="portfolio-image" style="background-image: url('${project.image}')">
        <div class="portfolio-overlay">
          <div class="portfolio-overlay-content">
            <h4>View Details</h4>
            <p>Click to learn more</p>
          </div>
        </div>
      </div>
      <div class="portfolio-content">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="portfolio-tech">
          ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

function setupPortfolioFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  
  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      const filter = this.getAttribute('data-filter');
      
      // Update active button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
      
      // Filter portfolio items
      filterPortfolioItems(filter);
      currentFilter = filter;
    });
  });
}

// FIXED - Portfolio filtering function
function filterPortfolioItems(filter) {
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  
  portfolioItems.forEach(item => {
    const category = item.getAttribute('data-category');
    
    if (filter === 'all' || category === filter) {
      item.style.display = 'block';
      item.style.opacity = '0';
      item.style.transform = 'scale(0.8)';
      
      // Animate in
      setTimeout(() => {
        item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        item.style.opacity = '1';
        item.style.transform = 'scale(1)';
      }, 50);
    } else {
      item.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
      item.style.opacity = '0';
      item.style.transform = 'scale(0.8)';
      
      setTimeout(() => {
        item.style.display = 'none';
      }, 200);
    }
  });
}

// Modal functionality - FIXED
function setupModal() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;
  
  // Close modal when clicking outside
  modal.addEventListener('click', function(e) {
    if (e.target === modal) {
      closeModal();
    }
  });
  
  // Close modal with ESC key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });
}

// FIXED - Modal opening function
function openModal(projectId) {
  const project = portfolioData.projects.find(p => p.id === projectId);
  const modal = document.getElementById('project-modal');
  
  if (project && modal) {
    const modalImage = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalTechnologies = document.getElementById('modal-technologies');
    
    if (modalImage) {
      modalImage.src = project.image;
      modalImage.alt = project.title;
    }
    
    if (modalTitle) {
      modalTitle.textContent = project.title;
    }
    
    if (modalDescription) {
      modalDescription.textContent = project.description;
    }
    
    if (modalTechnologies) {
      modalTechnologies.innerHTML = 
        project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('');
    }
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal() {
  const modal = document.getElementById('project-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }
}

// Contact form functionality
function setupContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (validateForm()) {
      // Simulate form submission
      showFormSuccess();
      form.reset();
    }
  });
  
  // Real-time validation
  const inputs = form.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    input.addEventListener('blur', function() {
      validateField(this);
    });
    
    input.addEventListener('input', function() {
      clearFieldError(this);
    });
  });
}

function validateForm() {
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const subject = document.getElementById('subject');
  const message = document.getElementById('message');
  
  let isValid = true;
  
  if (name && !validateField(name)) isValid = false;
  if (email && !validateField(email)) isValid = false;
  if (subject && !validateField(subject)) isValid = false;
  if (message && !validateField(message)) isValid = false;
  
  return isValid;
}

function validateField(field) {
  const value = field.value.trim();
  const fieldName = field.getAttribute('id');
  let isValid = true;
  let errorMessage = '';
  
  // Clear previous errors
  clearFieldError(field);
  
  // Required field validation
  if (!value) {
    errorMessage = `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
    isValid = false;
  } else {
    // Specific validations
    switch (fieldName) {
      case 'name':
        if (value.length < 2) {
          errorMessage = 'Name must be at least 2 characters';
          isValid = false;
        }
        break;
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          errorMessage = 'Please enter a valid email address';
          isValid = false;
        }
        break;
      case 'subject':
        if (value.length < 5) {
          errorMessage = 'Subject must be at least 5 characters';
          isValid = false;
        }
        break;
      case 'message':
        if (value.length < 10) {
          errorMessage = 'Message must be at least 10 characters';
          isValid = false;
        }
        break;
    }
  }
  
  if (!isValid) {
    showFieldError(field, errorMessage);
  }
  
  return isValid;
}

function showFieldError(field, message) {
  const errorElement = field.parentElement.querySelector('.form-error');
  if (errorElement) {
    errorElement.textContent = message;
    errorElement.classList.add('show');
    field.style.borderColor = 'var(--color-error)';
  }
}

function clearFieldError(field) {
  const errorElement = field.parentElement.querySelector('.form-error');
  if (errorElement) {
    errorElement.classList.remove('show');
    field.style.borderColor = 'var(--color-border)';
  }
}

function showFormSuccess() {
  // Create success message
  const successMessage = document.createElement('div');
  successMessage.className = 'status status--success';
  successMessage.textContent = 'Message sent successfully! I\'ll get back to you soon.';
  successMessage.style.position = 'fixed';
  successMessage.style.top = '20px';
  successMessage.style.right = '20px';
  successMessage.style.zIndex = '9999';
  
  document.body.appendChild(successMessage);
  
  // Remove message after 5 seconds
  setTimeout(() => {
    successMessage.remove();
  }, 5000);
}

// Scroll effects
function setupScrollEffects() {
  // Back to top button
  const backToTopBtn = document.getElementById('back-to-top');
  
  window.addEventListener('scroll', function() {
    if (backToTopBtn) {
      if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }
    
    // Update navigation on scroll
    updateActiveNavLink();
  });
  
  // Scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observe sections for scroll animations
  document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
  });
}

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  let currentSection = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.clientHeight;
    
    if (window.pageYOffset >= sectionTop && 
        window.pageYOffset < sectionTop + sectionHeight) {
      currentSection = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

// Utility functions
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    const offsetTop = section.offsetTop - 70; // Account for fixed navbar
    window.scrollTo({
      top: offsetTop,
      behavior: 'smooth'
    });
  }
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// Performance optimization
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Add debounced scroll handler
window.addEventListener('scroll', debounce(() => {
  // Scroll-dependent operations
}, 100));

// Preload critical images
function preloadImages() {
  const criticalImages = [
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop'
  ];
  
  criticalImages.forEach(src => {
    const img = new Image();
    img.src = src;
  });
}

// Initialize preloading
preloadImages();

// Make functions global for onclick handlers
window.openModal = openModal;
window.closeModal = closeModal;
window.scrollToSection = scrollToSection;
window.scrollToTop = scrollToTop;