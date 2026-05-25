  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 60);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach(r => observer.observe(r));
  
  const callbackTrigger = document.getElementById('callbackTrigger');
const callbackModal = document.getElementById('callbackModal');
const closeModal = document.getElementById('closeModal');

callbackTrigger.addEventListener('click', () => {
  callbackModal.classList.add('active');
});

closeModal.addEventListener('click', () => {
  callbackModal.classList.remove('active');
});

callbackModal.addEventListener('click', (e) => {
  if (e.target === callbackModal) {
    callbackModal.classList.remove('active');
  }
});

const callbackForm = document.getElementById('callbackForm');

callbackForm.addEventListener('submit', (e) => {

  e.preventDefault();

  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const email = document.getElementById('email').value;
  const query = document.getElementById('query').value;

  const message = `Hello FirstLink,%0A%0A
Callback Request:%0A
Name: ${name}%0A
Mobile: ${phone}%0A
Email: ${email}%0A
Query: ${query}`;

  const whatsappURL = `https://wa.me/917795551666?text=${message}`;

  window.open(whatsappURL, '_blank');

});