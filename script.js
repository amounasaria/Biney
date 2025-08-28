// Menu mobile
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const nav = document.getElementById('nav');

mobileMenuBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// Fermer le menu en cliquant sur un lien
const navLinks = document.querySelectorAll('nav ul li a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
    });
});

// Formulaire de contact
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Récupération des valeurs du formulaire
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Ici, vous ajouteriez le code pour envoyer les données à votre serveur
    console.log('Formulaire soumis:', { name, email, subject, message });
    
    // Affichage d'une alerte de confirmation
    alert('Merci ' + name + '! Votre message a été envoyé. Nous vous répondrons bientôt.');
    
    // Réinitialisation du formulaire
    contactForm.reset();
});

// Animation au défilement
window.addEventListener('scroll', () => {
    const elements = document.querySelectorAll('.service-card, .blog-card, .testimonial');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if(elementPosition < screenPosition) {
            element.style.opacity = 1;
            element.style.transform = 'translateY(0)';
        }
    });
});

// Initialisation des animations
document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.service-card, .blog-card, .testimonial');
    
    elements.forEach(element => {
        element.style.opacity = 0;
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Déclenchement du scroll event pour l'animation initiale
    window.dispatchEvent(new Event('scroll'));
});