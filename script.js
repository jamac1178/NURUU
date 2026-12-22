// Add business contact details here; WhatsApp uses an international number with digits only.
const BUSINESS_CONTACT = {
  whatsappPhone: '254186481193',
  phone: '',
  email: 'nuruucarrentals@gmail.com',
  social: {
    instagram: 'https://www.instagram.com/nuruu_tours_and_carhire/',
    tiktok: 'https://www.tiktok.com/@nuruu_tours_and_c?_r=1&_t=ZS-9CNtqGdD0pc',
    facebook: '',
    linkedin: '',
  },
};
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');
const bookingForm = document.querySelector('#booking-form');
const serviceSelect = document.querySelector('#service-select');
const vehicleSelect = document.querySelector('#vehicle-select');
const heroVisual = document.querySelector('.hero-visual');
const heroVideo = document.querySelector('.hero-video');

document.querySelectorAll('.fleet-book[data-vehicle]').forEach((link) => {
  const option = document.createElement('option');
  option.value = link.dataset.vehicle;
  option.textContent = link.dataset.vehicle;
  vehicleSelect.append(option);
});

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const connection = navigator.connection;
const shouldSaveData = connection && connection.saveData;

if (heroVideo && !prefersReducedMotion && !shouldSaveData) {
  heroVideo.addEventListener('playing', () => heroVisual.classList.add('is-playing'), { once: true });
  heroVideo.addEventListener('error', () => heroVisual.classList.remove('is-playing'));

  if ('IntersectionObserver' in window) {
    const heroObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        heroVideo.play().catch(() => heroVisual.classList.remove('is-playing'));
      } else {
        heroVideo.pause();
      }
    }, { threshold: 0.1 });
    heroObserver.observe(heroVisual);
  } else {
    heroVideo.play().catch(() => heroVisual.classList.remove('is-playing'));
  }
}

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  const revealTargets = document.querySelectorAll(
    'main > section:not(.hero) > :not(.journey-stage), .service-grid > *, .fleet-grid > *, .destination-grid > *, .why-grid > *',
  );
  const revealCounts = new Map();
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

  revealTargets.forEach((element) => {
    const siblingIndex = revealCounts.get(element.parentElement) || 0;
    revealCounts.set(element.parentElement, siblingIndex + 1);
    element.style.setProperty('--reveal-order', Math.min(siblingIndex, 4));
    element.dataset.reveal = '';
    revealObserver.observe(element);
  });
}

function getWhatsAppUrl(message) {
  const phone = BUSINESS_CONTACT.whatsappPhone.replace(/\D/g, '');
  const recipient = phone ? `${phone}?` : '?';
  return `https://wa.me/${recipient}text=${encodeURIComponent(message)}`;
}

document.querySelectorAll('[data-contact]').forEach((link) => {
  const contactType = link.dataset.contact;
  if (contactType === 'whatsapp') {
    link.href = getWhatsAppUrl('Hello NURUU Tours and Car Hire, I’d like to make an enquiry.');
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return;
  }

  const value = BUSINESS_CONTACT[contactType];
  if (!value) return;

  link.hidden = false;
  if (contactType === 'phone') {
    link.href = `tel:${value.replace(/\D/g, '')}`;
  } else {
    link.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(value)}&su=${encodeURIComponent('Website Inquiry')}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  link.querySelector('[data-contact-value]').textContent = value;
});

document.querySelectorAll('[data-social]').forEach((link) => {
  const url = BUSINESS_CONTACT.social[link.dataset.social];
  if (!url) return;
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.hidden = false;
});

menuToggle.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  navigation.classList.toggle('is-open', !isExpanded);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  });
});

document.querySelectorAll('[data-service]').forEach((link) => {
  link.addEventListener('click', () => {
    serviceSelect.value = link.dataset.service;
  });
});

document.querySelectorAll('[data-vehicle]').forEach((link) => {
  link.addEventListener('click', () => {
    const vehicle = link.dataset.vehicle;
    const matchingOption = Array.from(vehicleSelect.options).find((option) => option.text === vehicle);
    if (matchingOption) vehicleSelect.value = matchingOption.value;
    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
  });
});

document.querySelectorAll('[data-destination]').forEach((link) => {
  link.addEventListener('click', () => {
    serviceSelect.value = 'Tours';
    document.querySelector('#trip-details').value = `I'm interested in a tour to ${link.dataset.destination}.`;
  });
});

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  const formData = new FormData(bookingForm);
  const details = [
    'Hello NURUU Tours and Car Hire,',
    '',
    'I would like to make a booking enquiry.',
    '',
    `Selected service: ${formData.get('service')}`,
    `Travel date: ${formData.get('date') || 'To be confirmed'}`,
    `Preferred vehicle: ${formData.get('vehicle') || 'Not sure yet'}`,
    `Additional information: ${formData.get('details')?.trim() || 'None provided'}`,
  ].join('\n');

  window.open(getWhatsAppUrl(details), '_blank', 'noopener,noreferrer');
});

document.querySelector('#year').textContent = new Date().getFullYear();
