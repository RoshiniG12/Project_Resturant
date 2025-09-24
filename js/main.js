document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar & Active Link Highlight
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section, header');
    const nav = document.getElementById('main-nav');

    window.addEventListener('scroll', () => {
        // Sticky Navbar
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        // Active Link Highlight
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - nav.clientHeight - 50) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.href.includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Smooth Scroll on Nav Link Click
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.hash !== '') {
                e.preventDefault();
                const targetId = link.hash;
                const targetSection = document.querySelector(targetId);
                window.scrollTo({
                    top: targetSection.offsetTop - nav.clientHeight,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. JS Form Validation
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (event) => {
        if (!contactForm.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
        }
        contactForm.classList.add('was-validated');
    }, false);

    // 3. Gallery Lightbox
    const imageModal = document.getElementById('imageModal');
    imageModal.addEventListener('show.bs.modal', (event) => {
        const triggerLink = event.relatedTarget;
        const imageUrl = triggerLink.getAttribute('data-img-url');
        const imageAlt = triggerLink.getAttribute('data-img-alt');
        const modalImage = imageModal.querySelector('#modalImage');

        modalImage.src = imageUrl;
        modalImage.alt = imageAlt;
    });

    // 4. Today's Special Badge (Optional Stretch Goal)
    const today = new Date().getDay(); // 0 for Sunday, 1 for Monday, etc.
    if (today === 5 || today === 6) { // Friday or Saturday
        const specialBadge = document.querySelector('.todays-special-badge');
        if (specialBadge) {
            specialBadge.classList.remove('d-none');
        }
    }

    // 5. Dark Mode Toggle (Optional Stretch Goal)
    const darkModeToggles = document.querySelectorAll('.dark-mode-toggle');
    const body = document.body;

    // Check localStorage for existing mode
    const currentMode = localStorage.getItem('theme');
    if (currentMode) {
        body.classList.add(currentMode);
        const darkModeSwitch = document.getElementById('darkModeSwitch');
        if (darkModeSwitch && currentMode === 'dark-mode') {
            darkModeSwitch.checked = true;
        }
    }

    darkModeToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            const isDarkMode = body.classList.contains('dark-mode');
            localStorage.setItem('theme', isDarkMode ? 'dark-mode' : 'light-mode');
            
            // Update the switch state for consistency
            const darkModeSwitch = document.getElementById('darkModeSwitch');
            if (darkModeSwitch) {
                darkModeSwitch.checked = isDarkMode;
            }
        });
    });
});

// Function to show/hide the "Today's Special" badge
function handleTodaysSpecialBadge() {
    // Get the current day of the week (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
    const today = new Date().getDay();

    // Define the day for the special. For this example, let's say Tuesday (which is day 2).
    // You can change this number to any day you want (0-6).
    const specialDay = 2;

    // Get the badge element by its class name
    const specialBadge = document.querySelector('.todays-special-badge');

    // Check if the badge element exists on the page
    if (specialBadge) {
        // If today's day matches the special day, show the badge
        if (today === specialDay) {
            // Use the Bootstrap d-block or d-inline-block to make the badge visible
            specialBadge.classList.remove('d-none');
        } else {
            // If it's not the special day, ensure the badge remains hidden
            specialBadge.classList.add('d-none');
        }
    }
}

// Run the function when the page loads
document.addEventListener('DOMContentLoaded', handleTodaysSpecialBadge);