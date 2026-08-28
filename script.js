/* ==========================================================
   ANDRO — shared script
   ========================================================== */

/* Mobile nav toggle */
document.addEventListener('DOMContentLoaded', function () {

    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');

    if (toggle && links) {
        toggle.addEventListener('click', function () {
            links.classList.toggle('open');
        });

        links.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                links.classList.remove('open');
            });
        });
    }

    /* Highlight the active nav link based on current page */
    const current = window.location.pathname.split('/').pop() || 'index.html';

    document.querySelectorAll('.nav-links a').forEach(function (link) {
        const href = link.getAttribute('href');
        if (href === current) {
            link.classList.add('active');
        }
    });

    /* Scroll-reveal for elements marked .reveal */
    const revealEls = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window && revealEls.length) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealEls.forEach(function (el) { observer.observe(el); });
    } else {
        revealEls.forEach(function (el) { el.classList.add('in'); });
    }

    /* Contact form validation */
    const form = document.getElementById('contactForm');

    if (form) {
        form.addEventListener('submit', function (event) {
            event.preventDefault();

            let valid = true;

            const fields = [
                { id: 'name', error: 'nameError', message: 'Please enter your name.' },
                { id: 'email', error: 'emailError', message: 'Please enter a valid email address.', isEmail: true },
                { id: 'projectType', error: 'projectTypeError', message: 'Please select a project type.' },
                { id: 'message', error: 'messageError', message: 'Tell me a little about the project.' }
            ];

            fields.forEach(function (field) {
                const input = document.getElementById(field.id);
                const errorEl = document.getElementById(field.error);
                let fieldValid = input.value.trim().length > 0;

                if (fieldValid && field.isEmail) {
                    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    fieldValid = emailPattern.test(input.value.trim());
                }

                if (!fieldValid) {
                    errorEl.textContent = field.message;
                    input.style.borderColor = '#ff6c8f';
                    valid = false;
                } else {
                    errorEl.textContent = '';
                    input.style.borderColor = '#3d3e65';
                }
            });

            const formMessage = document.getElementById('formMessage');

            if (valid) {
                formMessage.textContent = 'Message sent — I\'ll get back to you within a day.';
                formMessage.className = 'form-message show success';
                form.reset();
            } else {
                formMessage.textContent = 'Please fix the highlighted fields and try again.';
                formMessage.className = 'form-message show error';
            }
        });
    }

});
