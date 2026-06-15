document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       TEXT ROTATOR (HERO SECTION)
       ========================================================================== */
    const rotatorItems = [
        document.getElementById('rotator-item-1'),
        document.getElementById('rotator-item-2'),
        document.getElementById('rotator-item-3'),
        document.getElementById('rotator-item-4')
    ];
    let activeRotatorIndex = 0;

    function rotateSpecialties() {
        const currentItem = rotatorItems[activeRotatorIndex];
        currentItem.classList.remove('active');
        currentItem.classList.add('leaving');

        setTimeout(() => {
            currentItem.classList.remove('leaving');
        }, 500);

        activeRotatorIndex = (activeRotatorIndex + 1) % rotatorItems.length;
        const nextItem = rotatorItems[activeRotatorIndex];
        nextItem.classList.add('active');
    }
    
    setInterval(rotateSpecialties, 3500);

    /* ==========================================================================
       MOBILE NAVIGATION HAMBURGER MENU
       ========================================================================== */
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileNavToggle && navbar) {
        mobileNavToggle.addEventListener('click', () => {
            mobileNavToggle.classList.toggle('active');
            navbar.classList.toggle('active');
        });

        // Close mobile menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNavToggle.classList.remove('active');
                navbar.classList.remove('active');
            });
        });
    }

    /* ==========================================================================
       SCROLL TRIGGERS & NAV HIGHLIGHTING
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    const scrollTriggers = document.querySelectorAll('.scroll-trigger');

    // Appearance on scroll
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appeared');
                
                // If it is the skills section, animate progress bars
                if (entry.target.id === 'skills') {
                    animateProgressBars();
                }
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    scrollTriggers.forEach(trigger => {
        appearOnScroll.observe(trigger);
    });

    // Active Link Highlight
    const activeOptions = {
        threshold: 0.3,
        rootMargin: "-10% 0px -60% 0px"
    };

    const activeNavObserver = new IntersectionObserver((entries) => {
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
    }, activeOptions);

    sections.forEach(section => {
        activeNavObserver.observe(section);
    });

    // Header sticky styling on scroll
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(11, 15, 25, 0.95)';
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.2)';
        } else {
            header.style.background = 'rgba(11, 15, 25, 0.7)';
            header.style.boxShadow = 'none';
        }
    });

    /* ==========================================================================
       EXPANDABLE TIMELINE ITEMS
       ========================================================================== */
    const expandBtns = document.querySelectorAll('.expand-btn');

    expandBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('aria-controls');
            const targetDetails = document.getElementById(targetId);
            const isExpanded = btn.getAttribute('aria-expanded') === 'true';

            if (isExpanded) {
                btn.setAttribute('aria-expanded', 'false');
                btn.querySelector('.expand-text').textContent = 'Show Key Responsibilities';
                targetDetails.style.maxHeight = '0px';
            } else {
                btn.setAttribute('aria-expanded', 'true');
                btn.querySelector('.expand-text').textContent = 'Hide Key Responsibilities';
                targetDetails.style.maxHeight = targetDetails.scrollHeight + 'px';
            }
        });
    });

    /* ==========================================================================
       SKILLS TAB FILTERING & PROGRESS BAR ANIMATIONS
       ========================================================================== */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const activeContent = document.getElementById(`tab-content-${targetTab}`);
            activeContent.classList.add('active');
            
            // Re-animate bars inside the active tab
            animateProgressBars(activeContent);
        });
    });

    function animateProgressBars(container = document) {
        const progressFills = container.querySelectorAll('.progress-bar-fill');
        progressFills.forEach(fill => {
            const targetWidth = fill.getAttribute('data-width');
            // Slight delay for smooth visual transition
            setTimeout(() => {
                fill.style.width = targetWidth;
            }, 100);
        });
    }

    // Initialize progress bars in active visible tab initially
    const initialActiveTab = document.querySelector('.tab-content.active');
    if (initialActiveTab) {
        // Trigger manual check when loading page
        const skillsSection = document.getElementById('skills');
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                animateProgressBars(initialActiveTab);
                observer.disconnect();
            }
        }, { threshold: 0.1 });
        observer.observe(skillsSection);
    }

    /* ==========================================================================
       LINE BALANCING & CYCLE TIME SIMULATOR
       ========================================================================== */
    // DOM Elements
    const ranges = {
        stn1: document.getElementById('range-stn1'),
        stn2: document.getElementById('range-stn2'),
        stn3: document.getElementById('range-stn3'),
        stn4: document.getElementById('range-stn4')
    };

    const labels = {
        stn1: document.getElementById('label-stn1'),
        stn2: document.getElementById('label-stn2'),
        stn3: document.getElementById('label-stn3'),
        stn4: document.getElementById('label-stn4')
    };

    const bars = {
        stn1: document.getElementById('bar-station-1'),
        stn2: document.getElementById('bar-station-2'),
        stn3: document.getElementById('bar-station-3'),
        stn4: document.getElementById('bar-station-4')
    };

    const barVals = {
        stn1: document.getElementById('bar-val-station-1'),
        stn2: document.getElementById('bar-val-station-2'),
        stn3: document.getElementById('bar-val-station-3'),
        stn4: document.getElementById('bar-val-station-4')
    };

    const taktDisplay = document.getElementById('sim-metric-takt');
    const throughputDisplay = document.getElementById('sim-metric-throughput');
    const efficiencyDisplay = document.getElementById('sim-metric-efficiency');
    const taktLimitVal = document.getElementById('takt-limit-val');
    const taktLimitLine = document.querySelector('.takt-limit-line');
    const statusMessage = document.getElementById('sim-status-message');

    // Quick Action Buttons
    const btnBalance = document.getElementById('btn-methodology-balance');
    const btnSMED = document.getElementById('btn-methodology-smed');
    const btnPoka = document.getElementById('btn-methodology-poka');
    const btnReset = document.getElementById('btn-methodology-reset');

    // Default station times
    const defaults = { stn1: 45, stn2: 75, stn3: 40, stn4: 30 };

    function calculateLineMetrics() {
        const times = {
            stn1: parseInt(ranges.stn1.value),
            stn2: parseInt(ranges.stn2.value),
            stn3: parseInt(ranges.stn3.value),
            stn4: parseInt(ranges.stn4.value)
        };

        // Update Text Labels
        Object.keys(times).forEach(stn => {
            labels[stn].textContent = `${times[stn]}s`;
            barVals[stn].textContent = `${times[stn]}s`;
            
            // Adjust bar heights (relative to 100 max value)
            bars[stn].style.height = `${times[stn]}%`;
        });

        // Math Calculations
        const taktTime = Math.max(times.stn1, times.stn2, times.stn3, times.stn4);
        const hourlyOutput = Math.round(3600 / taktTime);
        const sumTimes = times.stn1 + times.stn2 + times.stn3 + times.stn4;
        const lineEfficiency = ((sumTimes / (4 * taktTime)) * 100).toFixed(1);

        // Update displays
        taktDisplay.textContent = `${taktTime}s`;
        throughputDisplay.textContent = hourlyOutput;
        efficiencyDisplay.textContent = `${lineEfficiency}%`;
        
        // Update Chart Limit line (100 represents 100% height)
        taktLimitVal.textContent = `${taktTime}s`;
        taktLimitLine.style.bottom = `${taktTime}%`;

        // Highlight Bottleneck Station
        Object.keys(bars).forEach(stn => {
            if (times[stn] === taktTime) {
                bars[stn].classList.add('bottleneck');
            } else {
                bars[stn].classList.remove('bottleneck');
            }
        });
    }

    // Attach slider event listeners
    Object.keys(ranges).forEach(stn => {
        ranges[stn].addEventListener('input', () => {
            calculateLineMetrics();
            statusMessage.textContent = "Manual adjustments updated.";
            statusMessage.style.borderColor = "var(--accent-primary)";
            statusMessage.style.color = "var(--accent-primary)";
            statusMessage.style.background = "rgba(6, 182, 212, 0.05)";
        });
    });

    // Quick Action: Balance
    btnBalance.addEventListener('click', () => {
        // Redistribute workload evenly
        ranges.stn1.value = 55;
        ranges.stn2.value = 50;
        ranges.stn3.value = 40;
        ranges.stn4.value = 45;
        calculateLineMetrics();
        statusMessage.textContent = "IE Methodology: Balanced workload! Repetitive task elements shifted from Stn 2 to Stn 1 & Stn 4.";
        statusMessage.style.borderColor = "var(--accent-primary)";
        statusMessage.style.color = "var(--accent-primary)";
        statusMessage.style.background = "rgba(6, 182, 212, 0.05)";
    });

    // Quick Action: SMED (Single Minute Exchange of Dies)
    btnSMED.addEventListener('click', () => {
        // Setup time reduced
        ranges.stn2.value = 45;
        calculateLineMetrics();
        statusMessage.textContent = "IE Methodology: SMED tool modification on Stn 2 insertion jaws. Bottleneck reduced to 45s.";
        statusMessage.style.borderColor = "var(--accent-primary)";
        statusMessage.style.color = "var(--accent-primary)";
        statusMessage.style.background = "rgba(6, 182, 212, 0.05)";
    });

    // Quick Action: Poka-Yoke
    btnPoka.addEventListener('click', () => {
        // Guided tray eliminates search time and errors
        ranges.stn2.value = 50;
        calculateLineMetrics();
        statusMessage.textContent = "IE Methodology: Poka-Yoke guide rails implemented at Stn 2. Defect reworks eliminated, cycle time down to 50s.";
        statusMessage.style.borderColor = "var(--accent-primary)";
        statusMessage.style.color = "var(--accent-primary)";
        statusMessage.style.background = "rgba(6, 182, 212, 0.05)";
    });

    // Reset Defaults
    btnReset.addEventListener('click', () => {
        ranges.stn1.value = defaults.stn1;
        ranges.stn2.value = defaults.stn2;
        ranges.stn3.value = defaults.stn3;
        ranges.stn4.value = defaults.stn4;
        calculateLineMetrics();
        statusMessage.textContent = "Simulator values reset to default.";
        statusMessage.style.borderColor = "var(--accent-amber)";
        statusMessage.style.color = "var(--accent-amber)";
        statusMessage.style.background = "rgba(245, 158, 11, 0.05)";
    });

    // Initial Calculator Run
    calculateLineMetrics();

    /* ==========================================================================
       CONTACT FORM VALIDATION & MODAL
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const successOverlay = document.getElementById('success-overlay');
    const btnCloseSuccess = document.getElementById('btn-close-success');
    
    const fields = {
        name: {
            input: document.getElementById('contact-name'),
            error: document.getElementById('err-contact-name')
        },
        email: {
            input: document.getElementById('contact-email'),
            error: document.getElementById('err-contact-email')
        },
        message: {
            input: document.getElementById('contact-message'),
            error: document.getElementById('err-contact-message')
        }
    };

    function validateField(fieldName) {
        const field = fields[fieldName];
        const value = field.input.value.trim();
        const parent = field.input.parentElement;

        if (fieldName === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                parent.classList.add('invalid');
                return false;
            }
        } else {
            if (value === '') {
                parent.classList.add('invalid');
                return false;
            }
        }

        parent.classList.remove('invalid');
        return true;
    }

    // Keyup listeners to clear errors on typing
    Object.keys(fields).forEach(key => {
        fields[key].input.addEventListener('input', () => {
            validateField(key);
        });
    });

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let isValid = true;
            Object.keys(fields).forEach(key => {
                if (!validateField(key)) {
                    isValid = false;
                }
            });

            if (isValid) {
                // Log mock form data details (for diagnostic verification)
                console.log("Form Submitted Successfully:", {
                    name: fields.name.input.value,
                    email: fields.email.input.value,
                    message: fields.message.input.value
                });

                // Clear fields
                contactForm.reset();
                Object.keys(fields).forEach(key => {
                    fields[key].input.blur();
                });

                // Open Success Overlay
                successOverlay.classList.add('active');
            }
        });
    }

    if (btnCloseSuccess) {
        btnCloseSuccess.addEventListener('click', () => {
            successOverlay.classList.remove('active');
        });
    }

    /* ==========================================================================
       CLIPBOARD COPY LOGIC & TOAST NOTIFICATION
       ========================================================================== */
    const copyBtns = document.querySelectorAll('.copy-btn');
    const toast = document.getElementById('toast-message');

    function showToast(text) {
        toast.textContent = text;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2000);
    }

    copyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const textToCopy = btn.getAttribute('data-copy');
            if (navigator.clipboard && window.isSecureContext) {
                // Clipboard API method
                navigator.clipboard.writeText(textToCopy)
                    .then(() => {
                        showToast(`"${textToCopy}" copied to clipboard!`);
                    })
                    .catch(err => {
                        console.error('Clipboard copy failed:', err);
                        fallbackCopy(textToCopy);
                    });
            } else {
                fallbackCopy(textToCopy);
            }
        });
    });

    function fallbackCopy(text) {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed"; // prevent scrolling to bottom
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            showToast(`"${text}" copied to clipboard!`);
        } catch (err) {
            console.error('Fallback copy failed:', err);
            showToast('Failed to copy to clipboard.');
        }
        document.body.removeChild(textArea);
    }
});
