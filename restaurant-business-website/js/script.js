const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('show');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

const form = document.getElementById('contactForm');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const message = document.getElementById('message');
    const successMessage = document.getElementById('successMessage');

    let valid = true;

    const setError = (id, text) => {
      document.getElementById(id).textContent = text;
      valid = false;
    };

    document.querySelectorAll('.error').forEach((error) => error.textContent = '');
    successMessage.textContent = '';

    if (name.value.trim().length < 3) {
      setError('nameError', 'Name must be at least 3 characters.');
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      setError('emailError', 'Please enter a valid email address.');
    }

    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone.value.trim())) {
      setError('phoneError', 'Please enter a valid 10 digit phone number.');
    }

    if (message.value.trim().length < 10) {
      setError('messageError', 'Message must be at least 10 characters.');
    }

    if (valid) {
      successMessage.textContent = 'Thank you! Your request has been submitted successfully.';
      form.reset();
    }
  });
}
