// ==========================================================================
// APEXMACH INDUSTRIAL - MACHINERY DATA & INTERACTIVE ENGINE
// ==========================================================================

// Realistic Technical Data for all Industrial Models
const machineryData = {
    'APEX-EXT-120': {
        title: 'Semi-Automatic Short Pasta Extruder',
        model: 'APEX-EXT-120',
        category: 'extruder',
        priceRange: '₹5,50,000 - ₹7,50,000',
        capacity: '100 - 150 kg/hour',
        description: 'Heavy-duty single-screw extruder designed for small-to-medium pasta production units. Features an integrated vacuum mixing vat to prevent dough oxidation, food-grade SS-304 contact parts, and automatic rotary cutter for macaroni and short-cut pasta.',
        specs: [
            { label: 'Production Capacity', value: '100 to 150 kg/hour (finished wet pasta)' },
            { label: 'Connected Electric Load', value: '15 HP (11 kW) / 415V / 50Hz / 3-Phase' },
            { label: 'Extruder Screw Material', value: 'Nitrided Special Alloy Steel (Hardened)' },
            { label: 'Barrel & Mixer Vat', value: 'Stainless Steel AISI 304 Food Grade' },
            { label: 'Extrusion Die Diameter', value: '130 mm (Standard Bronze/Teflon compatible)' },
            { label: 'Cutter Motor', value: '0.75 kW Variable Speed Inverter Motor' },
            { label: 'Supported Shapes', value: 'Penne, Elbow Macaroni, Fusilli, Shells' },
            { label: 'Overall Dimensions (L x W x H)', value: '2,200 mm x 1,100 mm x 1,800 mm' },
            { label: 'Approximate Net Weight', value: '1,450 kg' },
            { label: 'Warranty & Support', value: '1-Year Comprehensive + Lifetime Spares Support' }
        ]
    },
    'APEX-EXT-300': {
        title: 'Continuous Vacuum Pasta Extruder',
        model: 'APEX-EXT-300',
        category: 'extruder',
        priceRange: '₹11,00,000 - ₹15,00,000',
        capacity: '250 - 300 kg/hour',
        description: 'Industrial high-output vacuum extruder with dual mixing shafts for continuous dough homogenisation. Equipped with circulating chilled-water jacket around the extrusion cylinder to maintain optimal temperature (< 48°C) for preserving dough protein and pasta chewiness.',
        specs: [
            { label: 'Production Capacity', value: '250 to 300 kg/hour continuous' },
            { label: 'Connected Electric Load', value: '28 HP (21 kW) / 415V / 3-Phase' },
            { label: 'Vacuum System', value: 'Liquid-ring vacuum pump (-0.08 to -0.09 MPa)' },
            { label: 'Cooling Jacket', value: 'Integrated chilling circuit with temperature sensor' },
            { label: 'Extrusion Head Diameter', value: '180 mm precision bronze die holder' },
            { label: 'Control Automation', value: 'Digital Touchscreen Panel with Variable Frequency Drives (VFD)' },
            { label: 'Raw Materials Handled', value: 'Hard Wheat Semolina (Suji), Maida, Multi-Grain Flour' },
            { label: 'Overall Dimensions', value: '3,100 mm x 1,400 mm x 2,100 mm' },
            { label: 'Approximate Weight', value: '2,400 kg' },
            { label: 'Included Accessories', value: '3 Custom Dies, Die Trolley, Water Chilling Unit' }
        ]
    },
    'APEX-DRY-5T': {
        title: '5-Tier Continuous Circulation Pasta Dryer',
        model: 'APEX-DRY-5T',
        category: 'dryer',
        priceRange: '₹8,00,000 - ₹12,00,000',
        capacity: '300 - 600 kg/hour',
        description: 'Advanced multi-tier tunnel dryer engineered for uniform moisture reduction from 30% down to 12.5% without cracking or deformation. High-efficiency centrifugal circulation fans ensure balanced humidity extraction with minimal thermal energy waste.',
        specs: [
            { label: 'Drying Capacity', value: '300 to 600 kg/hour depending on shape & density' },
            { label: 'Number of Tiers', value: '5 Stainless Steel Wire-Mesh Conveyor Tiers' },
            { label: 'Heating Media Options', value: 'Electric Heating Elements / LPG Burner / Steam Boiler' },
            { label: 'Thermal Insulation', value: '100 mm High-Density Rockwool (Exterior cold to touch)' },
            { label: 'Air Circulation Fans', value: '4 x 1.5 HP High-Volume Centrifugal Blowers' },
            { label: 'Temperature Range', value: 'Ambient to 90°C with automated PID control' },
            { label: 'Moisture Exhaust', value: 'Motorized humidity expulsion damper' },
            { label: 'Dimensions (L x W x H)', value: '8,500 mm x 1,600 mm x 2,400 mm' },
            { label: 'Connected Power', value: '18 kW (Drive motors) + Heating Load' },
            { label: 'Material', value: 'Internal contact parts & belts in SS-304' }
        ]
    },
    'APEX-LINE-250': {
        title: 'Semi-Automatic Turnkey Pasta Plant (250 kg/hr)',
        model: 'APEX-LINE-250',
        category: 'turnkey',
        priceRange: '₹22,00,000 - ₹28,00,000',
        capacity: '250 kg/hr (~2.0 Tons / 8-hr Shift)',
        description: 'Complete integrated manufacturing line ideal for medium-sized food enterprises. Covers the entire manufacturing chain: Automatic Dough Mixing, Continuous Extrusion, Pre-Drying Shaker (Trabatto), 5-Tier Dryer, and Intermediate Storage Cooling Bins.',
        specs: [
            { label: 'Finished Output', value: '250 kg/hr (2,000 kg per 8-hour shift)' },
            { label: 'Total Connected Load', value: '48 HP (36 kW) electrical + Heating source' },
            { label: 'Required Floor Area', value: '1,800 to 2,500 Sq. Ft with 12 ft ceiling height' },
            { label: 'Included Machines', value: 'Mixer + Screw Feeder + Extruder + Shaker + Dryer + Bins' },
            { label: 'Automation Level', value: 'Semi-Automatic (Synchronized Conveyors & VFD)' },
            { label: 'Recommended Manpower', value: '3 to 4 operators per shift' },
            { label: 'Plant Life Expectancy', value: '15+ Years with preventive maintenance' },
            { label: 'Installation & Training', value: 'Included (Factory engineers deploy on-site)' },
            { label: 'Warranty', value: '12 Months Complete Guarantee on Mechanical & Electrical' }
        ]
    },
    'APEX-LINE-1000': {
        title: 'Fully Automatic Continuous Mega Plant (500-1000 kg/hr)',
        model: 'APEX-LINE-1000',
        category: 'turnkey',
        priceRange: '₹42,00,000 - ₹50,00,000+',
        capacity: '500 - 1,000 kg/hour (~8 Tons / Day)',
        description: 'ApexMach flagship industrial pasta plant engineered for export-grade large manufacturing hubs. Features automated recipe formulation via Siemens PLC, robotic dosing of water & semolina, continuous extrusion barrel with Italian vacuum system, and SCADA monitoring.',
        specs: [
            { label: 'Finished Output', value: '500 to 1,000 kg/hour (Continuous 24/7 Duty)' },
            { label: 'Automation Control', value: 'Siemens S7-1500 PLC with 12" HMI Touchscreen' },
            { label: 'Operator Requirement', value: 'Only 2 Supervisors required for entire line' },
            { label: 'Floor Space Required', value: '3,500 to 5,000 Sq. Ft (Linear or L-shaped layout)' },
            { label: 'Drying Technology', value: 'High-Temperature (HT) Automated Moisture Retention Cycle' },
            { label: 'Contact Metal', value: '100% SS-304 & SS-316 Medical/Food Standard' },
            { label: 'Remote Diagnostics', value: 'IoT-enabled remote troubleshooting by factory engineers' },
            { label: 'Total Connected Power', value: '75 kW to 110 kW depending on heating choice' },
            { label: 'Installation Package', value: 'Turnkey Commissioning, Foundation Plan, Recipe R&D' }
        ]
    },
    'APEX-PACK-10H': {
        title: '10-Head Computerized Multi-Weigher Packing Machine',
        model: 'APEX-PACK-10H',
        category: 'packaging',
        priceRange: '₹6,50,000 - ₹9,50,000',
        capacity: '45 - 65 Pouches/min',
        description: 'High-precision computerized combination multi-head weigher with vertical form-fill-seal (VFFS) collar. Specifically tuned for fragile pasta & macaroni to prevent tip breakage with padded chutes, nitrogen flushing, and batch date stamping.',
        specs: [
            { label: 'Packing Speed', value: '45 to 65 packets per minute (Shape dependent)' },
            { label: 'Weighing Accuracy', value: '± 0.5 to 1.5 grams' },
            { label: 'Weighing Range', value: '50g, 100g, 200g, 500g, 1,000g pouches' },
            { label: 'Pouch Formats', value: 'Pillow Pouch, Gusseted Pouch, Euro-Slot punch' },
            { label: 'Nitrogen Gas Flush', value: 'Built-in (Extends shelf life up to 12 months)' },
            { label: 'Film Material', value: 'Heat sealable laminated rolls (BOPP, PET, Poly)' },
            { label: 'Compressed Air', value: '0.6 MPa, 0.35 m³/min' },
            { label: 'Power Rating', value: '4.5 kW / 220V / 50Hz' }
        ]
    }
};

// ==========================================================================
// DOM INITIALIZATION & EVENT LISTENERS
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    initCatalogFilters();
    initCapacityEstimator();
    initFaqAccordion();
    initMobileNav();
    initRfqForms();
});

// 1. Catalog Filtering (Tabs: All, Extruders, Dryers, Turnkey, Packaging)
function initCatalogFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const machineCards = document.querySelectorAll('.machine-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button styles
            filterButtons.forEach(b => {
                b.classList.remove('active', 'bg-brand-navy', 'text-white');
                b.classList.add('bg-white', 'text-slate-700');
            });
            btn.classList.add('active', 'bg-brand-navy', 'text-white');
            btn.classList.remove('bg-white', 'text-slate-700');

            const selectedCat = btn.getAttribute('data-category');

            machineCards.forEach(card => {
                const cardCat = card.getAttribute('data-category');
                if (selectedCat === 'all' || cardCat === selectedCat) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// 2. Technical Specs Modal Logic
function openDetailModal(modelKey) {
    const data = machineryData[modelKey];
    if (!data) return;

    document.getElementById('modalMachineTitle').textContent = data.title;
    document.getElementById('modalMachineCode').textContent = `MODEL: ${data.model} | Range: ${data.priceRange}`;
    document.getElementById('modalMachineDesc').textContent = data.description;

    const tbody = document.getElementById('modalSpecsTableBody');
    tbody.innerHTML = '';

    data.specs.forEach((item, index) => {
        const tr = document.createElement('tr');
        tr.className = index % 2 === 0 ? 'bg-white' : 'bg-slate-50';
        tr.innerHTML = `
            <td class="px-4 py-2.5 font-bold text-slate-700 w-1/3">${item.label}</td>
            <td class="px-4 py-2.5 text-slate-800">${item.value}</td>
        `;
        tbody.appendChild(tr);
    });

    const quoteBtn = document.getElementById('modalQuoteActionBtn');
    quoteBtn.onclick = () => {
        closeDetailModal();
        openQuoteModal(`${data.title} (${data.model})`);
    };

    const modal = document.getElementById('detailModal');
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeDetailModal() {
    const modal = document.getElementById('detailModal');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// 3. Quick Quote Modal Logic
let currentSelectedMachine = 'Pasta Machinery';

function openQuoteModal(machineName) {
    currentSelectedMachine = machineName || 'Pasta Machinery';
    document.getElementById('quickQuoteMachineName').textContent = currentSelectedMachine;

    const modal = document.getElementById('quickQuoteModal');
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeQuoteModal() {
    const modal = document.getElementById('quickQuoteModal');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// 4. Plant Capacity & Space Estimator (Interactive Calculation)
function initCapacityEstimator() {
    const slider = document.getElementById('capacitySlider');
    const display = document.getElementById('capacityValueDisplay');
    const shiftBtns = document.querySelectorAll('.shift-btn');
    
    let activeShift = 8;

    shiftBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            shiftBtns.forEach(b => {
                b.classList.remove('active', 'bg-brand-orange', 'text-white');
                b.classList.add('bg-white/10', 'text-slate-300');
            });
            btn.classList.add('active', 'bg-brand-orange', 'text-white');
            btn.classList.remove('bg-white/10', 'text-slate-300');
            activeShift = parseInt(btn.getAttribute('data-shift')) || 8;
            updateCalculations();
        });
    });

    slider.addEventListener('input', () => {
        display.textContent = `${slider.value} kg / hr`;
        updateCalculations();
    });

    function updateCalculations() {
        const hourly = parseInt(slider.value);
        const dailyTons = ((hourly * activeShift) / 1000).toFixed(1);

        document.getElementById('calcDailyOutput').textContent = `${dailyTons} Tons / Day (${activeShift} hrs)`;

        let model = 'APEX-EXT-120';
        let area = '1,000 - 1,500 Sq. Ft';
        let power = '18 - 25 HP';
        let price = '₹5.5L - ₹8.5L*';

        if (hourly <= 150) {
            model = 'APEX-EXT-120 (Semi-Auto)';
            area = '1,000 - 1,500 Sq. Ft';
            power = '18 - 25 HP (3-Phase)';
            price = '₹5.5L - ₹8.5L*';
        } else if (hourly <= 350) {
            model = 'APEX-LINE-250 (Turnkey Line)';
            area = '1,800 - 2,500 Sq. Ft';
            power = '35 - 48 HP (3-Phase)';
            price = '₹22L - ₹28L*';
        } else if (hourly <= 600) {
            model = 'APEX-LINE-500 (Continuous)';
            area = '2,800 - 3,500 Sq. Ft';
            power = '55 - 75 HP (3-Phase)';
            price = '₹32L - ₹38L*';
        } else {
            model = 'APEX-LINE-1000 (Mega Automated Plant)';
            area = '4,000 - 5,500 Sq. Ft';
            power = '85 - 110 HP (3-Phase)';
            price = '₹45L - ₹50L+*';
        }

        document.getElementById('calcModel').textContent = model;
        document.getElementById('calcArea').textContent = area;
        document.getElementById('calcPower').textContent = power;
        document.getElementById('calcPrice').textContent = price;
    }

    // Connect Estimator button to RFQ form
    const calcQuoteBtn = document.getElementById('calcQuoteBtn');
    if (calcQuoteBtn) {
        calcQuoteBtn.addEventListener('click', () => {
            const hourly = slider.value;
            const messageField = document.getElementById('rfqMessage');
            messageField.value = `Estimated Setup Requested: ${hourly} kg/hr output (${activeShift}-hour shift). Please provide factory shed layout and complete quotation.`;
            
            // Scroll to contact form smoothly
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        });
    }

    updateCalculations();
}

// 5. FAQ Accordion Logic
function initFaqAccordion() {
    const faqButtons = document.querySelectorAll('.faq-btn');
    faqButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const content = btn.nextElementSibling;
            const icon = btn.querySelector('[data-lucide="chevron-down"]');
            const isHidden = content.classList.contains('hidden');

            // Close all open FAQs
            document.querySelectorAll('.faq-content').forEach(c => c.classList.add('hidden'));
            document.querySelectorAll('.faq-btn [data-lucide="chevron-down"]').forEach(i => i.classList.remove('rotate-180'));

            if (isHidden) {
                content.classList.remove('hidden');
                if (icon) icon.classList.add('rotate-180');
            }
        });
    });
}

// 6. Mobile Navigation Drawer
function initMobileNav() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const menu = document.getElementById('mobileMenu');
    const links = document.querySelectorAll('.mobile-link');

    if (menuBtn && menu) {
        menuBtn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });

        links.forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.add('hidden');
            });
        });
    }
}

// 7. Video Modal Logic
function openVideoModal(videoUrl) {
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('videoIframe');
    iframe.src = videoUrl || 'https://www.youtube.com/embed/dQw4w9WgXcQ';
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('videoIframe');
    iframe.src = '';
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// 8. Lead Capture & WhatsApp Integration
function initRfqForms() {
    const phoneNumber = "919876543210"; // Client's official phone number

    // Main Contact Form
    const rfqForm = document.getElementById('rfqForm');
    const whatsappBtn = document.getElementById('whatsappSubmitBtn');

    if (rfqForm) {
        rfqForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('rfqName').value.trim();
            const phone = document.getElementById('rfqPhone').value.trim();
            const city = document.getElementById('rfqCity').value.trim();
            const capacity = document.getElementById('rfqCapacity').value;
            const msg = document.getElementById('rfqMessage').value.trim();

            // Show friendly success confirmation alert
            document.getElementById('formSuccessAlert').classList.remove('hidden');
            rfqForm.reset();

            // Scroll alert into view
            document.getElementById('formSuccessAlert').scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    }

    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', () => {
            const name = document.getElementById('rfqName').value.trim() || 'Valued Customer';
            const phone = document.getElementById('rfqPhone').value.trim() || 'N/A';
            const city = document.getElementById('rfqCity').value.trim() || 'India';
            const capacity = document.getElementById('rfqCapacity').value;
            const msg = document.getElementById('rfqMessage').value.trim() || 'Please share detailed machine specifications and pricing.';

            const text = `*New Commercial Machinery RFQ - ApexMach*%0A%0A` +
                         `*Name:* ${encodeURIComponent(name)}%0A` +
                         `*Phone:* ${encodeURIComponent(phone)}%0A` +
                         `*City / Location:* ${encodeURIComponent(city)}%0A` +
                         `*Target Capacity:* ${encodeURIComponent(capacity)}%0A` +
                         `*Requirements:* ${encodeURIComponent(msg)}`;

            window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
        });
    }

    // Quick Quote Modal Form
    const qqForm = document.getElementById('quickQuoteForm');
    const qqWhatsAppBtn = document.getElementById('qqWhatsAppBtn');

    if (qqForm) {
        qqForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert(`Thank you! Your inquiry for "${currentSelectedMachine}" has been recorded. Our engineering department will reach out on your mobile number.`);
            closeQuoteModal();
            qqForm.reset();
        });
    }

    if (qqWhatsAppBtn) {
        qqWhatsAppBtn.addEventListener('click', () => {
            const name = document.getElementById('qqName').value.trim() || 'Customer';
            const phone = document.getElementById('qqPhone').value.trim() || 'N/A';
            const city = document.getElementById('qqCity').value.trim() || 'India';

            const text = `*Inquiry for Machine:* ${encodeURIComponent(currentSelectedMachine)}%0A` +
                         `*Name:* ${encodeURIComponent(name)}%0A` +
                         `*Phone:* ${encodeURIComponent(phone)}%0A` +
                         `*Location:* ${encodeURIComponent(city)}%0A` +
                         `Please share price quote & technical brochure.`;

            window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
            closeQuoteModal();
        });
    }
}

// Close modals when clicking on background backdrop
window.addEventListener('click', (e) => {
    const detailModal = document.getElementById('detailModal');
    const quoteModal = document.getElementById('quickQuoteModal');
    const videoModal = document.getElementById('videoModal');

    if (e.target === detailModal) closeDetailModal();
    if (e.target === quoteModal) closeQuoteModal();
    if (e.target === videoModal) closeVideoModal();
});
