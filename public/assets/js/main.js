/**
 * ELEMECH SOLUTION ONE MEMBER P.L.C.
 * Interactive Scripting & UI Engine
 */

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initMobileNav();
    initScrollSpy();
    initServiceFilters();
    initGalleryFilters();
    initEstimator();
    initProfileModal();
    initContactForm();
});

/* -------------------------------------------------------------------------
   1. Theme Toggle (Dark / Light) with LocalStorage
   ------------------------------------------------------------------------- */
function initThemeToggle() {
    const themeBtn = document.getElementById('themeSwitchBtn');
    if (!themeBtn) return;

    const savedTheme = localStorage.getItem('elemech_theme') || 'light';
    setTheme(savedTheme);

    themeBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(nextTheme);
    });
}

function setTheme(theme) {
    const themeBtn = document.getElementById('themeSwitchBtn');
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (themeBtn) themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('elemech_theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
        if (themeBtn) themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('elemech_theme', 'light');
    }
}

/* -------------------------------------------------------------------------
   2. Mobile Navigation Toggle
   ------------------------------------------------------------------------- */
function initMobileNav() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    if (!menuBtn || !navLinks) return;

    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-open');
        const isOpen = navLinks.classList.contains('mobile-open');
        menuBtn.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });

    // Close on navigation click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('mobile-open');
            menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}

/* -------------------------------------------------------------------------
   3. ScrollSpy & Sticky Navigation
   ------------------------------------------------------------------------- */
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

/* -------------------------------------------------------------------------
   4. Services Filter Tabs
   ------------------------------------------------------------------------- */
function initServiceFilters() {
    const chips = document.querySelectorAll('.service-nav-filters .filter-chip');
    const cards = document.querySelectorAll('.service-card-modern');

    if (!chips.length || !cards.length) return;

    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            chips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');

            const filter = chip.getAttribute('data-filter');

            cards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

/* -------------------------------------------------------------------------
   5. Gallery Filtering
   ------------------------------------------------------------------------- */
function initGalleryFilters() {
    const chips = document.querySelectorAll('.gallery-nav-filters .filter-chip');
    const items = document.querySelectorAll('.gallery-card');

    if (!chips.length || !items.length) return;

    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            chips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');

            const filter = chip.getAttribute('data-filter');

            items.forEach(item => {
                const cat = item.getAttribute('data-category');
                if (filter === 'all' || cat === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

/* -------------------------------------------------------------------------
   6. Interactive System Sizing & BOQ Estimator
   ------------------------------------------------------------------------- */
function initEstimator() {
    const form = document.getElementById('systemEstimatorForm');
    const output = document.getElementById('estimatorOutput');

    if (!form || !output) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const systemType = document.getElementById('calcSystemType').value;
        const scale = document.getElementById('calcScale').value;
        const location = document.getElementById('calcLocation').value;

        let recommendation = '';
        let brands = '';
        let specs = '';

        switch (systemType) {
            case 'solar-pumping':
                recommendation = 'Solar-Powered Borehole / Surface Pumping Station';
                brands = 'Lorentz (Germany), Longi Monocrystalline PV, Copex Inverter';
                specs = scale === 'commercial' 
                    ? '15–30 kWp Solar PV Array, Lorentz Helical/Centrifugal Submersible, MPPT Controller, Auto AC/DC Generator Backup Switch'
                    : '3–7.5 kWp Array, DC Submersible Pump, Automated Float Sensor, Galvanized Tracker Mounting';
                break;
            case 'water-booster':
                recommendation = 'Multi-Stage Variable Speed (VFD) Pressure Boosting Skid';
                brands = 'Grundfos (Denmark), Pedrollo (Italy), Pentax (Italy)';
                specs = scale === 'commercial'
                    ? 'Triplex 3-Pump Duty/Assist/Standby System, Stainless Steel Manifold, VFD Controller, Expansion Vessels'
                    : 'Duplex 2-Pump Booster Set with Hydro-pneumatic Tank and Automated Pressure Sensors';
                break;
            case 'water-treatment':
                recommendation = 'Reverse Osmosis (RO) & Deep Ultrafiltration Plant';
                brands = 'Elemech Engineered Purification with Dow/Hydranautics Membranes';
                specs = scale === 'commercial'
                    ? '10,000–50,000 L/Day Industrial RO with Multimedia Sand Pre-filtration, Activated Carbon, and Anti-scalant Dosing'
                    : '1,500–5,000 L/Day Skid-mounted RO with Cartridge Polishing and UV Sterilizer';
                break;
            case 'firefighting':
                recommendation = 'Certified Fire Pump Skid & Wet Sprinkler Distribution';
                brands = 'Grundfos Fire (Denmark), Nafeco (UAE)';
                specs = scale === 'commercial'
                    ? 'NFPA-standard Diesel Main Pump + Electric Auxiliary + Jockey Pressure Maintenance Pump with Listed Controller'
                    : 'Electric Fire Pump Package with External Pillar Hydrants and Hose Reel Stations';
                break;
            case 'hvac':
                recommendation = 'Engineered Air Handling & Climate Control System';
                brands = 'Elemech Heavy-Duty Air Systems';
                specs = 'Central Air Handling Unit (AHU), Galvanized Steel Ductwork, HEPA/Bag Filter Bank, and Microprocessor Climate Panel';
                break;
            case 'generator':
                recommendation = 'Soundproof Silent Diesel Generator with Auto-Transfer Switch';
                brands = 'Perkins Engines (UK), Atlas Copco (Sweden), Kohler (Global)';
                specs = scale === 'commercial'
                    ? '150–500 kVA Super-Silent Canopy, 4-Pole Motor, Deep Sea Electronics ATS Controller, 24-Hour Base Tank'
                    : '25–60 kVA Silent Standby Genset with Automatic Mains Failure (AMF) Panel';
                break;
            default:
                recommendation = 'Custom Integrated Electro-Mechanical Solution';
                brands = 'Grundfos, Lorentz, Longi, Perkins';
                specs = 'Custom turnkey design adapted to site conditions.';
        }

        output.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:16px;">
                <div>
                    <span class="badge" style="margin-bottom:8px;">Recommended Engineering Configuration</span>
                    <h3 style="font-size:1.35rem; color:var(--text-primary); margin-top:6px;">${recommendation}</h3>
                </div>
                <button class="btn btn-sm btn-primary" onclick="document.getElementById('contact').scrollIntoView({behavior:'smooth'})">
                    Request Full BOQ Quote
                </button>
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:16px; margin-top:16px;">
                <div style="background:var(--bg-surface); padding:16px; border-radius:var(--radius-sm); border:1px solid var(--border-color);">
                    <strong style="display:block; font-size:0.8rem; color:var(--text-muted); text-transform:uppercase;">System Architecture</strong>
                    <span style="font-size:0.925rem; font-weight:600; color:var(--text-primary);">${specs}</span>
                </div>
                <div style="background:var(--bg-surface); padding:16px; border-radius:var(--radius-sm); border:1px solid var(--border-color);">
                    <strong style="display:block; font-size:0.8rem; color:var(--text-muted); text-transform:uppercase;">Authorized OEM Sourcing</strong>
                    <span style="font-size:0.925rem; font-weight:600; color:var(--primary);">${brands}</span>
                </div>
                <div style="background:var(--bg-surface); padding:16px; border-radius:var(--radius-sm); border:1px solid var(--border-color);">
                    <strong style="display:block; font-size:0.8rem; color:var(--text-muted); text-transform:uppercase;">Service Region & SLA</strong>
                    <span style="font-size:0.925rem; font-weight:600; color:var(--text-primary);">${location || 'Addis Ababa & Regional Ethiopia'} (On-site dispatch & 24/7 SLA)</span>
                </div>
            </div>
        `;
        output.classList.add('active');
    });
}

/* -------------------------------------------------------------------------
   7. Corporate Profile Modal Viewer
   ------------------------------------------------------------------------- */
function initProfileModal() {
    const openBtns = document.querySelectorAll('.open-profile-modal-btn');
    const modal = document.getElementById('profileModal');
    const closeBtn = document.getElementById('closeProfileModalBtn');
    const printBtn = document.getElementById('printProfileBtn');

    if (!modal) return;

    openBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    if (printBtn) {
        printBtn.addEventListener('click', () => {
            const printContent = document.getElementById('profileModalContent').innerHTML;
            const originalContent = document.body.innerHTML;
            document.body.innerHTML = `
                <div style="padding:40px; font-family:'Roboto',sans-serif; color:#0f172a;">
                    ${printContent}
                </div>
            `;
            window.print();
            document.body.innerHTML = originalContent;
            location.reload();
        });
    }
}

/* -------------------------------------------------------------------------
   8. Contact & RFQ Form Handler
   ------------------------------------------------------------------------- */
function initContactForm() {
    const form = document.getElementById('rfqContactForm');
    const statusMsg = document.getElementById('rfqStatusMsg');

    if (!form || !statusMsg) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = form.querySelector('[name="name"]').value;
        const email = form.querySelector('[name="email"]').value;
        const service = form.querySelector('[name="service"]').value;

        statusMsg.style.display = 'block';
        statusMsg.style.backgroundColor = 'rgba(16, 185, 129, 0.15)';
        statusMsg.style.color = '#047857';
        statusMsg.style.border = '1px solid #10b981';
        statusMsg.style.padding = '14px 18px';
        statusMsg.style.borderRadius = '8px';
        statusMsg.style.marginTop = '16px';
        statusMsg.innerHTML = `
            <strong>Thank you, ${name}!</strong> Your inquiry regarding <strong>${service}</strong> has been logged. 
            Our electro-mechanical engineering team in Addis Ababa will review your specifications and contact you at <strong>${email}</strong> or via phone within 24 hours.
        `;

        form.reset();
    });
}
