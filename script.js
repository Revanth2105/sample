// Toggle menu icon and navbar for mobile
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('fa-xmark');
    navbar.classList.toggle('active');
};

// Scroll sections active link highlighting
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });

    // Sticky header
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    // Remove toggle icon and navbar when clicking a link (mobile fix)
    menuIcon.classList.remove('fa-xmark');
    navbar.classList.remove('active');
};

// Text typing effect (using Typed.js library)
const typed = new Typed('.multiple-text', {
    strings: ['Frontend Developer', 'UI/UX Designer', 'Software Engineer'],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});

// Simple form submission handler (if not using a service like Formspree)
const contactForm = document.querySelector('.contact form');
contactForm.addEventListener('submit', function(event) {
    // Prevent default form submission
    event.preventDefault(); 
    
    // Simple alert (replace with a better success message/API call)
    alert('Thank you for your message! I will get back to you soon.');
    
    // Clear the form
    contactForm.reset();
});