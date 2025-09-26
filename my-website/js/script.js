// Mobile Navigation Toggle - SIMPLIFIED VERSION
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    console.log('Hamburger element:', hamburger); // Debug log
    console.log('Nav menu element:', navMenu); // Debug log
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            console.log('Hamburger clicked!'); // Debug log
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    } else {
        console.log('Hamburger not found!'); // Debug log
    }
    
    // Close menu when clicking on links
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Simple form validation
    const enquiryForm = document.querySelector('.enquiry-form');
    if (enquiryForm) {
        enquiryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            
            if (name.value && email.value && message.value) {
                alert('Thank you for your enquiry! We will contact you soon.');
                enquiryForm.reset();
            } else {
                alert('Please fill in all required fields.');
            }
        });
    }
    
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will reply soon.');
            contactForm.reset();
        });
    }
});