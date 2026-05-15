document.addEventListener('DOMContentLoaded', () => {
    
    // --- STICKY HEADER ---
    const stickyHeader = document.getElementById('stickyHeader');
    const heroSection = document.getElementById('hero');
    
    window.addEventListener('scroll', () => {
        // Appears when scrolling beyond first fold (hero section bottom)
        const heroBottom = heroSection ? heroSection.offsetTop + heroSection.offsetHeight / 2 : 500;
        if (window.scrollY > heroBottom) {
            stickyHeader.classList.add('visible');
        } else {
            stickyHeader.classList.remove('visible');
        }
    });

    // --- MOBILE MENU ---
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');
    const navActions = document.querySelector('.nav-actions');

    // Basic mobile menu toggle (just logging for this vanilla implementation as per standard)
    if(mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            // Can be expanded to a full mobile menu sidebar
            const isVisible = navLinks.style.display === 'flex';
            if (isVisible) {
                navLinks.style.display = 'none';
                navActions.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'white';
                navLinks.style.padding = '1rem';
                navLinks.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
                navActions.style.display = 'flex';
                navActions.style.position = 'absolute';
                navActions.style.top = 'calc(100% + 150px)';
            }
        });
    }

    // --- IMAGE CAROUSEL & ZOOM ---
    const mainImage = document.getElementById('mainImage');
    const thumbnails = document.querySelectorAll('.thumbnail');
    const prevImageBtn = document.getElementById('prevImageBtn');
    const nextImageBtn = document.getElementById('nextImageBtn');
    const zoomContainer = document.getElementById('imageZoomContainer');
    const zoomLens = document.getElementById('zoomLens');
    const zoomResult = document.getElementById('zoomResult');
    
    let currentImageIndex = 0;

    // Change main image based on thumbnail click
    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', () => {
            currentImageIndex = index;
            updateMainImage();
        });
    });

    function updateMainImage() {
        // Remove active class from all
        thumbnails.forEach(t => t.classList.remove('active'));
        // Add active to current
        thumbnails[currentImageIndex].classList.add('active');
        // Update main image src
        const newSrc = thumbnails[currentImageIndex].getAttribute('data-large') || thumbnails[currentImageIndex].src;
        mainImage.src = newSrc;
        // Also update the zoom result background image
        zoomResult.style.backgroundImage = `url('${newSrc}')`;
    }

    // Initialize first image zoom bg
    if(thumbnails.length > 0) {
        zoomResult.style.backgroundImage = `url('${thumbnails[0].getAttribute('data-large') || thumbnails[0].src}')`;
    }

    // Prev/Next Buttons
    if(prevImageBtn && nextImageBtn) {
        prevImageBtn.addEventListener('click', () => {
            currentImageIndex = (currentImageIndex > 0) ? currentImageIndex - 1 : thumbnails.length - 1;
            updateMainImage();
        });

        nextImageBtn.addEventListener('click', () => {
            currentImageIndex = (currentImageIndex < thumbnails.length - 1) ? currentImageIndex + 1 : 0;
            updateMainImage();
        });
    }

    // Zoom Effect Logic
    if(zoomContainer && zoomLens && zoomResult) {
        // Assume zoom ratio is ratio of large image size to small image size.
        // For simplicity, let's use a scale factor
        const cx = zoomResult.offsetWidth / zoomLens.offsetWidth;
        const cy = zoomResult.offsetHeight / zoomLens.offsetHeight;
        
        zoomContainer.addEventListener('mousemove', moveLens);
        zoomContainer.addEventListener('mouseenter', () => {
            zoomLens.style.opacity = '1';
            zoomResult.style.opacity = '1';
            zoomResult.style.visibility = 'visible';
            // Set background size on enter based on image dimensions
            const bgX = (mainImage.width * cx);
            const bgY = (mainImage.height * cy);
            zoomResult.style.backgroundSize = `${bgX}px ${bgY}px`;
        });
        zoomContainer.addEventListener('mouseleave', () => {
            zoomLens.style.opacity = '0';
            zoomResult.style.opacity = '0';
            setTimeout(() => {
                if(zoomResult.style.opacity === '0') {
                    zoomResult.style.visibility = 'hidden';
                }
            }, 300);
        });

        function moveLens(e) {
            const pos = getCursorPos(e);
            let x = pos.x - (zoomLens.offsetWidth / 2);
            let y = pos.y - (zoomLens.offsetHeight / 2);

            // Prevent lens from being positioned outside the image
            if (x > mainImage.width - zoomLens.offsetWidth) { x = mainImage.width - zoomLens.offsetWidth; }
            if (x < 0) { x = 0; }
            if (y > mainImage.height - zoomLens.offsetHeight) { y = mainImage.height - zoomLens.offsetHeight; }
            if (y < 0) { y = 0; }

            // Set lens position
            zoomLens.style.left = x + 'px';
            zoomLens.style.top = y + 'px';

            // Display zoom result
            // Calculate ratios dynamically in case image resizes
            const dynamicCx = zoomResult.offsetWidth / zoomLens.offsetWidth;
            const dynamicCy = zoomResult.offsetHeight / zoomLens.offsetHeight;
            zoomResult.style.backgroundPosition = `-${x * dynamicCx}px -${y * dynamicCy}px`;
        }

        function getCursorPos(e) {
            let x = 0, y = 0;
            e = e || window.event;
            const a = mainImage.getBoundingClientRect();
            // Calculate cursor position relative to the image
            x = e.pageX - a.left;
            y = e.pageY - a.top;
            // Consider any page scrolling
            x = x - window.scrollX;
            y = y - window.scrollY;
            return {x: x, y: y};
        }
    }

    // --- FAQ ACCORDION ---
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const body = item.querySelector('.accordion-body');
            const isActive = item.classList.contains('active');

            // Close all items
            document.querySelectorAll('.accordion-item').forEach(accItem => {
                accItem.classList.remove('active');
                accItem.querySelector('.accordion-body').style.display = 'none';
            });

            // If it wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
                body.style.display = 'block';
            }
        });
    });

    // --- APPLICATIONS CAROUSEL ---
    const appTrack = document.getElementById('appTrack');
    const prevAppBtn = document.getElementById('prevAppBtn');
    const nextAppBtn = document.getElementById('nextAppBtn');
    
    if (appTrack && prevAppBtn && nextAppBtn) {
        let appScrollPos = 0;
        // approximate card width + gap
        const cardWidth = document.querySelector('.app-card').offsetWidth + 32; 
        
        nextAppBtn.addEventListener('click', () => {
            const maxScroll = appTrack.scrollWidth - appTrack.clientWidth;
            if (appScrollPos < maxScroll) {
                appScrollPos += cardWidth;
                if (appScrollPos > maxScroll) appScrollPos = maxScroll;
                appTrack.style.transform = `translateX(-${appScrollPos}px)`;
            }
        });

        prevAppBtn.addEventListener('click', () => {
            if (appScrollPos > 0) {
                appScrollPos -= cardWidth;
                if (appScrollPos < 0) appScrollPos = 0;
                appTrack.style.transform = `translateX(-${appScrollPos}px)`;
            }
        });
    }

    // --- PROCESS TABS ---
    const processTabs = document.querySelectorAll('.process-tab');
    const processPanes = document.querySelectorAll('.process-pane');

    processTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs & panes
            processTabs.forEach(t => t.classList.remove('active'));
            processPanes.forEach(p => p.style.display = 'none');

            // Add active class to clicked tab
            tab.classList.add('active');

            // Show corresponding pane
            const targetId = tab.getAttribute('data-target');
            const targetPane = document.getElementById(targetId);
            if(targetPane) {
                targetPane.style.display = 'flex';
            }
        });
    });

    // Form submission prevention for demo
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your inquiry. Our team will contact you shortly.');
            contactForm.reset();
        });
    }

});
