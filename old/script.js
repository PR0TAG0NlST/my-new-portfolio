document.addEventListener('DOMContentLoaded', () => {

    // 1. Intersection Observer for Bento Cards (Fade in animation)
    const bentoCards = document.querySelectorAll('.bento-card');
    
    const cardObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of card is visible
    };

    const cardObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered delay based on DOM order for a nice ripple effect
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100); 
                // Stop observing once animated in
                observer.unobserve(entry.target);
            }
        });
    }, cardObserverOptions);

    bentoCards.forEach(card => cardObserver.observe(card));


    // 2. Intersection Observer for Floating Nav Highlighting
    const navLinks = document.querySelectorAll('.nav-link:not(.contact-btn)');
    const sections = ['home', 'about', 'projects', 'experience'].map(id => document.getElementById(id));
    
    // We observe the grid container and the experience container
    const navObserverOptions = {
        root: null,
        rootMargin: '-30% 0px -70% 0px', // Trigger roughly in upper middle of viewport
        threshold: 0
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Remove active class from all
                navLinks.forEach(link => link.classList.remove('active'));
                
                // Add active class to corresponding link
                const id = entry.target.getAttribute('id');
                const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, navObserverOptions);

    sections.forEach(section => {
        if (section) navObserver.observe(section);
    });

    // Smooth scrolling for pill nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                // Scroll to element with an offset for the floating nav
                const offsetTop = targetSection.getBoundingClientRect().top + window.pageYOffset - 100;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

});
