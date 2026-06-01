/* ==========================================================================
   JAVASCRIPT FOR SUHANI KOTHARI'S PORTFOLIO
   One-Page Features: Mobile Menu, Scroll Spy, Reveal Animations, Modals, & Form Demo
   ========================================================================== */

// DISABLE BROWSER SCROLL RESTORATION & FORCE SCROLL TO HOME ON REFRESH
if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
}

window.addEventListener('load', () => {
    if (window.location.hash) {
        // Remove hash from the URL without triggering jump or page reload
        history.replaceState("", document.title, window.location.pathname + window.location.search);
    }
    // Scroll instantly to the top (Home/Hero Section)
    window.scrollTo({
        top: 0,
        behavior: 'auto'
    });
});

document.addEventListener('DOMContentLoaded', () => {

    /* --------------------------------------------------------------------------
       TYPED.JS-STYLE TYPING EFFECT (Vanilla JS)
       -------------------------------------------------------------------------- */
    const typedTextSpan = document.getElementById("typed-text");
    const cursorSpan = document.getElementById("typed-cursor");
    const textArray = ["Frontend Learner", "UI/UX Explorer", "Student Developer", "Tech Project Builder"];
    const typingSpeed = 100;
    const erasingSpeed = 60;
    const newTextDelay = 1500; 
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            if (cursorSpan && !cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
            if (typedTextSpan) typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            if (cursorSpan) cursorSpan.classList.remove("typing");
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            if (cursorSpan && !cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
            if (typedTextSpan) typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            if (cursorSpan) cursorSpan.classList.remove("typing");
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingSpeed + 800);
        }
    }

    if (typedTextSpan) {
        setTimeout(type, 500);
    }

    /* --------------------------------------------------------------------------
       1. MOBILE MENU TOGGLE
       -------------------------------------------------------------------------- */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });
    }

    // Close mobile menu when a navigation link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileToggle && navMenu) {
                mobileToggle.classList.remove('open');
                navMenu.classList.remove('open');
            }
        });
    });


    /* --------------------------------------------------------------------------
       2. SCROLL HEADER STYLES & FLOATING BUTTON
       -------------------------------------------------------------------------- */
    const header = document.getElementById('navbar');
    const scrollTopBtn = document.getElementById('scroll-top-btn');

    const handleScroll = () => {
        const scrollY = window.scrollY;

        // Shrink navbar and add frosted glass backdrop
        if (header) {
            if (scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }

        // Show/hide floating back to top button
        if (scrollTopBtn) {
            if (scrollY > 500) {
                scrollTopBtn.style.opacity = '1';
                scrollTopBtn.style.pointerEvents = 'auto';
            } else {
                scrollTopBtn.style.opacity = '0';
                scrollTopBtn.style.pointerEvents = 'none';
            }
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger once on startup


    /* --------------------------------------------------------------------------
       3. SCROLL SPY ACTIVE NAV LINK HIGHLIGHT
       -------------------------------------------------------------------------- */
    const sections = Array.from(navLinks)
        .map(link => document.querySelector(link.getAttribute('href')))
        .filter(el => el !== null);
    
    const navObserverOptions = {
        root: null,
        rootMargin: '-25% 0px -55% 0px', //Sweet spot tracking section in viewport
        threshold: 0
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, navObserverOptions);

    sections.forEach(section => navObserver.observe(section));


    /* --------------------------------------------------------------------------
       4. SCROLL REVEAL ANIMATIONS
       -------------------------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserverOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px', // Trigger shortly before element enters viewport
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Reveal only once
            }
        });
    }, revealObserverOptions);

    revealElements.forEach(element => revealObserver.observe(element));


    /* --------------------------------------------------------------------------
       5. CONTACT FORM INTERACTIVE HANDLER
       -------------------------------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop page reload

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (name && email && message) {
                alert(`Thank you, ${name}! This form is currently a front-end demo.`);
                contactForm.reset(); // Reset form
            }
        });
    }

    /* --------------------------------------------------------------------------
       6. INTERACTIVE MOUSE TILT EFFECT FOR REDESIGNED ORBIT VISUAL
       -------------------------------------------------------------------------- */
    const orbitContainer = document.querySelector('.orbit-visual-container');
    if (orbitContainer) {
        orbitContainer.addEventListener('mousemove', (e) => {
            const rect = orbitContainer.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within element
            const y = e.clientY - rect.top;  // y position within element
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate rotation angles (max 10 degrees tilt)
            const rotateY = ((x - centerX) / centerX) * 10;
            const rotateX = -((y - centerY) / centerY) * 10;
            
            // Apply 3D perspective tilt
            orbitContainer.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        orbitContainer.addEventListener('mouseleave', () => {
            // Reset to flat
            orbitContainer.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        });
    }

    /* --------------------------------------------------------------------------
       6B. INTERACTIVE MOUSE FOLLOW GLOW BACKGROUND (Desktop Only)
       -------------------------------------------------------------------------- */
    const interactiveGlow = document.getElementById('interactive-glow');
    if (interactiveGlow && window.innerWidth > 768) {
        let mouseX = -999;
        let mouseY = -999;
        let currentX = -999;
        let currentY = -999;
        let isFirstMove = true;
        let isGlowActive = false;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            if (isFirstMove) {
                // Instantly snap to the cursor on first mousemove to prevent slow sweep from corner
                currentX = mouseX;
                currentY = mouseY;
                isFirstMove = false;
                interactiveGlow.style.opacity = '1';
            }
            
            if (!isGlowActive) {
                isGlowActive = true;
                requestAnimationFrame(updateGlowPosition);
            }
        });

        // Hide glow if mouse leaves the window
        document.addEventListener('mouseleave', () => {
            interactiveGlow.style.opacity = '0';
            isFirstMove = true; // reset first move snap
        });

        function updateGlowPosition() {
            // Smooth linear interpolation (lerp)
            currentX += (mouseX - currentX) * 0.08;
            currentY += (mouseY - currentY) * 0.08;

            interactiveGlow.style.left = `${currentX}px`;
            interactiveGlow.style.top = `${currentY}px`;

            // Only continue loop if mouse coordinates are moving/valid and cursor is inside window
            if (Math.abs(mouseX - currentX) > 0.1 || Math.abs(mouseY - currentY) > 0.1) {
                requestAnimationFrame(updateGlowPosition);
            } else {
                isGlowActive = false;
            }
        }
    }

    /* --------------------------------------------------------------------------
       6C. GLOBAL BACKGROUND PORTRAIT PHOTO GLOW FALLBACK LOADER
       -------------------------------------------------------------------------- */
    const testImg = new Image();
    testImg.src = 'profile.jpg';
    testImg.onload = () => {
        document.body.classList.add('bg-profile-jpg');
    };
    testImg.onerror = () => {
        const testImg2 = new Image();
        testImg2.src = 'profile.jpeg';
        testImg2.onload = () => {
            document.body.classList.add('bg-profile-jpeg');
        };
    };

});

/* --------------------------------------------------------------------------
   6. PROJECT DETAIL MODALS (GLOBAL ACCESS FOR INLINE TRIGGERS)
   -------------------------------------------------------------------------- */
window.openModal = (projectId) => {
    const modal = document.getElementById(`modal-${projectId}`);
    if (modal) {
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
    }
};

window.closeModal = (projectId) => {
    const modal = document.getElementById(`modal-${projectId}`);
    if (modal) {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
    }
};

// Close modal clicking outside the modal box
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('active');
        e.target.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
    }
});

// Close modal pressing Escape key
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const activeModals = document.querySelectorAll('.modal-overlay.active');
        activeModals.forEach(modal => {
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('modal-open');
        });
    }
});
