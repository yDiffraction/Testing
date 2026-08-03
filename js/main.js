document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  var navToggle = document.getElementById('navToggle');
  var primaryNav = document.getElementById('primaryNav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = primaryNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    primaryNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        primaryNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Contact/order form validation (front-end only demo, no backend)
  var form = document.getElementById('orderForm');
  if (!form) return;

  var formStatus = document.getElementById('formStatus');

  function setError(fieldId, errorId, message) {
    var field = document.getElementById(fieldId);
    var errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = message;
    if (field) field.closest('.form-field').classList.toggle('has-error', !!message);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var message = document.getElementById('message').value.trim();
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    var isValid = true;

    if (!name) {
      setError('name', 'nameError', 'Please enter your name.');
      isValid = false;
    } else {
      setError('name', 'nameError', '');
    }

    if (!email || !emailPattern.test(email)) {
      setError('email', 'emailError', 'Please enter a valid email address.');
      isValid = false;
    } else {
      setError('email', 'emailError', '');
    }

    if (!message) {
      setError('message', 'messageError', 'Let us know what you would like to order.');
      isValid = false;
    } else {
      setError('message', 'messageError', '');
    }

    if (!isValid) {
      formStatus.textContent = 'Please fix the highlighted fields.';
      formStatus.className = 'form-status error';
      return;
    }

    formStatus.textContent = 'Thanks, ' + name + '! This demo form doesn’t send real orders, but on a live site you’d get a confirmation email shortly.';
    formStatus.className = 'form-status success';
    form.reset();
  });
});
