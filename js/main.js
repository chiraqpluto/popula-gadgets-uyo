// js/main.js

// Mobile Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Simple Filter Logic for Products Page
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filterValue = button.getAttribute('data-filter');

            productCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// js/main.js

// Formspree AJAX Submission
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault(); // Prevent the default form submission redirect

        const formData = new FormData(contactForm);
        const endpoint = contactForm.getAttribute('action');

        // Show a loading state (optional but good for UX)
        formStatus.textContent = "Sending...";
        formStatus.style.color = "var(--text-muted)";

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Success: Clear the form and show success message
                contactForm.reset();
                formStatus.textContent = "Thanks for reaching out! We'll get back to you shortly.";
                formStatus.style.color = "#25D366"; // A nice green color
            } else {
                // Formspree returns errors in a specific format
                const data = await response.json();
                if (Object.hasOwn(data, 'errors')) {
                    formStatus.textContent = data.errors.map(error => error.message).join(", ");
                } else {
                    formStatus.textContent = "Oops! There was a problem submitting your form.";
                }
                formStatus.style.color = "#ef4444"; // Red error color
            }
        } catch (error) {
            // Network error
            formStatus.textContent = "Oops! There was a problem submitting your form.";
            formStatus.style.color = "#ef4444";
        }
    });
}

// js/main.js (Add this to the bottom)

// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 800, // Animation duration in milliseconds
    easing: 'ease-in-out', // Smooth easing
    once: true, // Whether animation should happen only once - while scrolling down
    offset: 100, // Offset (in px) from the original trigger point
});

