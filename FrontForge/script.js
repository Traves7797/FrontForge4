const loadingScreen = document.querySelector('.loading-screen');
const progressBar = document.querySelector('.progress-bar');
const backToTop = document.getElementById('backToTop');
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;
const year = document.getElementById('year');
const typedText = document.querySelector('.typed-text');

window.addEventListener('load', () => {
  setTimeout(() => {
    loadingScreen.classList.add('hidden');
  }, 700);
});

function updateTheme() {
  const savedTheme = localStorage.getItem('frontforge-theme');
  if (savedTheme) {
    root.setAttribute('data-theme', savedTheme);
  }
}

function toggleTheme() {
  const currentTheme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  root.setAttribute('data-theme', currentTheme);
  localStorage.setItem('frontforge-theme', currentTheme);
  themeToggle.querySelector('i').className = currentTheme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

updateTheme();
if (themeToggle) {
  themeToggle.addEventListener('click', toggleTheme);
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    siteNav.classList.toggle('open');
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  });
}

document.querySelectorAll('.site-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));

const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const target = Number(entry.target.dataset.target);
    let count = 0;
    const step = Math.ceil(target / 90);
    const timer = setInterval(() => {
      count += step;
      if (count >= target) {
        entry.target.textContent = target;
        clearInterval(timer);
        return;
      }
      entry.target.textContent = count;
    }, 20);
    counterObserver.unobserve(entry.target);
  });
}, { threshold: 0.6 });

counters.forEach((counter) => counterObserver.observe(counter));

const navLinks = document.querySelectorAll('.site-nav a');
const sections = [...document.querySelectorAll('main section[id]')];

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
  progressBar.style.width = `${scrollPercent}%`;

  backToTop.classList.toggle('visible', scrollTop > 500);

  sections.forEach((section) => {
    const top = section.offsetTop - 120;
    const bottom = top + section.offsetHeight;
    if (scrollTop >= top && scrollTop < bottom) {
      navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${section.id}`));
    }
  });
});

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

if (year) {
  year.textContent = new Date().getFullYear();
}

const phrases = ['Designing luminous digital experiences.', 'Building future-ready product stories.', 'Connecting creators across the globe.'];
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const current = phrases[phraseIndex];
  typedText.textContent = current.slice(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex += 1;
    setTimeout(typeLoop, 70);
    return;
  }

  if (deleting && charIndex > 0) {
    charIndex -= 1;
    setTimeout(typeLoop, 40);
    return;
  }

  deleting = !deleting;
  if (!deleting) {
    phraseIndex = (phraseIndex + 1) % phrases.length;
  }
  setTimeout(typeLoop, deleting ? 700 : 1000);
}

typeLoop();

const slides = Array.from(document.querySelectorAll('.slide'));
const dotsContainer = document.querySelector('.slider-dots');
let currentSlide = 0;

function renderDots() {
  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
    dot.addEventListener('click', () => showSlide(index));
    dotsContainer.appendChild(dot);
  });
}

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle('active', slideIndex === currentSlide);
  });
  Array.from(dotsContainer.children).forEach((dot, dotIndex) => {
    dot.classList.toggle('active', dotIndex === currentSlide);
  });
}

if (dotsContainer && slides.length) {
  renderDots();
  showSlide(0);
  setInterval(() => showSlide(currentSlide + 1), 4500);
}

document.querySelectorAll('.slider-btn').forEach((button) => {
  button.addEventListener('click', () => {
    const action = button.dataset.action;
    if (action === 'next') {
      showSlide(currentSlide + 1);
    } else if (action === 'prev') {
      showSlide(currentSlide - 1);
    }
  });
});

const testimonials = Array.from(document.querySelectorAll('.testimonial'));
const testimonialDots = document.querySelector('.testimonial-dots');
let testimonialIndex = 0;

function renderTestimonialDots() {
  testimonials.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Go to testimonial ${index + 1}`);
    dot.addEventListener('click', () => showTestimonial(index));
    testimonialDots.appendChild(dot);
  });
}

function showTestimonial(index) {
  testimonialIndex = (index + testimonials.length) % testimonials.length;
  testimonials.forEach((item, itemIndex) => {
    item.classList.toggle('active', itemIndex === testimonialIndex);
  });
  Array.from(testimonialDots.children).forEach((dot, dotIndex) => {
    dot.classList.toggle('active', dotIndex === testimonialIndex);
  });
}

if (testimonialDots && testimonials.length) {
  renderTestimonialDots();
  showTestimonial(0);
  setInterval(() => showTestimonial(testimonialIndex + 1), 5000);
}

document.querySelectorAll('[data-testimonial]').forEach((button) => {
  button.addEventListener('click', () => {
    const direction = button.dataset.testimonial;
    if (direction === 'next') {
      showTestimonial(testimonialIndex + 1);
    } else {
      showTestimonial(testimonialIndex - 1);
    }
  });
});

document.querySelectorAll('.faq-question').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.parentElement;
    const isActive = item.classList.contains('active');

    document.querySelectorAll('.faq-item').forEach((faqItem) => {
      faqItem.classList.remove('active');
      faqItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });

    if (!isActive) {
      item.classList.add('active');
      button.setAttribute('aria-expanded', 'true');
    }
  });
});

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const commentList = document.getElementById('commentList');
const commentInput = document.getElementById('message');
let comments = [];
let editId = null;

const loadComments = () => {
  const stored = localStorage.getItem('bsitComments');
  comments = stored ? JSON.parse(stored) : [];
};

const saveComments = () => {
  localStorage.setItem('bsitComments', JSON.stringify(comments));
};

const renderComments = () => {
  commentList.innerHTML = '';
  if (!comments.length) {
    commentList.innerHTML = '<p class="text-muted">No comments yet. Add one to start the conversation.</p>';
    return;
  }

  comments.forEach((comment) => {
    const card = document.createElement('article');
    card.className = 'comment-card';
    card.innerHTML = `
      <p>${comment.text}</p>
      <div class="comment-actions">
        <button type="button" data-action="edit" data-id="${comment.id}">Edit</button>
        <button type="button" data-action="delete" data-id="${comment.id}">Delete</button>
      </div>
    `;
    commentList.appendChild(card);
  });
};

const setFormState = (message = '', id = null) => {
  commentInput.value = message;
  editId = id;
  formMessage.textContent = id ? 'Editing comment. Save changes or leave blank to cancel.' : '';
  document.querySelector('#contactForm button[type="submit"]').textContent = id ? 'Update comment' : 'Send comment';
};

const resetForm = () => {
  commentInput.value = '';
  editId = null;
  document.querySelector('#contactForm button[type="submit"]').textContent = 'Send comment';
};

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const message = commentInput.value.trim();

  if (!message) {
    formMessage.textContent = 'Please write a comment before sending.';
    return;
  }

  if (editId) {
    comments = comments.map((comment) => comment.id === editId ? { ...comment, text: message } : comment);
    formMessage.textContent = 'Comment updated successfully.';
  } else {
    comments.unshift({ id: Date.now().toString(), text: message });
    formMessage.textContent = 'Comment added successfully.';
  }

  saveComments();
  renderComments();
  resetForm();
});

commentList?.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;

  const action = button.dataset.action;
  const id = button.dataset.id;

  if (action === 'edit') {
    const comment = comments.find((item) => item.id === id);
    if (comment) setFormState(comment.text, id);
  }

  if (action === 'delete') {
    comments = comments.filter((item) => item.id !== id);
    saveComments();
    renderComments();
    formMessage.textContent = 'Comment deleted.';
    if (editId === id) resetForm();
  }
});

loadComments();
renderComments();
