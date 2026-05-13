// Navigation mobile
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mainNav = document.getElementById('main-nav');

mobileMenuBtn.addEventListener('click', () => {
    mainNav.classList.toggle('active');
    const icon = mobileMenuBtn.querySelector('i');
    if (mainNav.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
        document.body.style.overflow = 'hidden';
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        document.body.style.overflow = 'auto';
    }
});

// Fermer le menu en cliquant sur un lien
document.querySelectorAll('.main-nav a').forEach(link => {
    link.addEventListener('click', () => {
        mainNav.classList.remove('active');
        mobileMenuBtn.querySelector('i').classList.remove('fa-times');
        mobileMenuBtn.querySelector('i').classList.add('fa-bars');
        document.body.style.overflow = 'auto';
    });
});

// Date picker avec Flatpickr
document.addEventListener('DOMContentLoaded', function() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    flatpickr.localize(flatpickr.l10ns.fr);
    
    const checkinPicker = flatpickr("#checkin", {
        minDate: "today",
        dateFormat: "d/m/Y",
        onChange: function(selectedDates, dateStr, instance) {
            if (selectedDates[0]) {
                checkoutPicker.set("minDate", new Date(selectedDates[0].getTime() + 86400000));
            }
        }
    });
    
    const checkoutPicker = flatpickr("#checkout", {
        minDate: tomorrow,
        dateFormat: "d/m/Y"
    });
});

// Galerie interactive
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.thumbnail img');

function changeImage(thumb, altText) {
    // Mettre à jour l'image principale
    const mainImg = document.getElementById('expandedImg');
    mainImg.src = thumb.src;
    mainImg.alt = altText;
    
    // Mettre à jour les miniatures actives
    document.querySelectorAll('.thumbnail').forEach(thumb => {
        thumb.classList.remove('active');
    });
    thumb.parentElement.classList.add('active');
    
    // Mettre à jour l'index courant
    currentSlideIndex = Array.from(slides).indexOf(thumb);
}

// Ouvrir la lightbox
document.querySelector('.main-gallery-image').addEventListener('click', function() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const caption = document.getElementById('caption');
    
    lightbox.style.display = "block";
    lightboxImg.src = this.querySelector('img').src;
    caption.innerHTML = this.querySelector('img').alt;
    document.body.style.overflow = 'hidden';
});

// Fermer la lightbox
function closeLightbox() {
    document.getElementById('lightbox').style.display = "none";
    document.body.style.overflow = 'auto';
}

// Navigation dans la lightbox
function plusSlides(n) {
    currentSlideIndex += n;
    
    if (currentSlideIndex >= slides.length) { currentSlideIndex = 0; }
    if (currentSlideIndex < 0) { currentSlideIndex = slides.length - 1; }
    
    const lightboxImg = document.getElementById('lightbox-img');
    const caption = document.getElementById('caption');
    
    lightboxImg.src = slides[currentSlideIndex].src;
    caption.innerHTML = slides[currentSlideIndex].alt;
    
    // Mettre à jour l'affichage principal
    changeImage(slides[currentSlideIndex], slides[currentSlideIndex].alt);
}

// Fermer en cliquant en dehors de l'image
window.addEventListener('click', function(event) {
    const lightbox = document.getElementById('lightbox');
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// Navigation au clavier
document.addEventListener('keydown', function(e) {
    const lightbox = document.getElementById('lightbox');
    if (lightbox.style.display === "block") {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") plusSlides(-1);
        if (e.key === "ArrowRight") plusSlides(1);
    }
});

// Animation au défilement
function animateOnScroll() {
    const elements = document.querySelectorAll('.feature-item, .testimonial, .about-container');
    
    elements.forEach(element => {
        const position = element.getBoundingClientRect();
        
        // Si l'élément est visible à l'écran
        if(position.top < window.innerHeight - 100) {
            element.classList.add('fade-in');
        }
    });
}

// Écouter l'événement de défilement
window.addEventListener('scroll', animateOnScroll);
// Initialiser au chargement
window.addEventListener('load', animateOnScroll);

// Formulaire de réservation
document.getElementById('booking-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    const guests = document.getElementById('guests').value;
    
    if (!checkin || !checkout) {
        alert('Veuillez sélectionner les dates de séjour');
        return;
    }
    
    // Simuler une vérification de disponibilité
    const loading = document.createElement('div');
    loading.className = 'loading';
    loading.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Vérification en cours...';
    this.appendChild(loading);
    
    setTimeout(() => {
        loading.remove();
        alert('Disponibilité vérifiée! Vous allez être redirigé vers la page de réservation.');
        window.location.href = 'reservation.html?checkin=' + checkin + '&checkout=' + checkout + '&guests=' + guests;
    }, 2000);
});


