// ==========================================================================
// PASTAPRO MACHINES - TECHNICAL DATA & INTERACTIVITY ENGINE
// ==========================================================================

const machineryData = {
    'APEX-EXT-120': {
        title: 'Industrial Pasta Extruder',
        model: 'PASTAPRO-EXT-120',
        category: 'extruder',
        priceRange: '₹5,00,000 + GST',
        capacity: '100 - 150 kg/hour',
        description: 'Heavy-duty commercial food extruder designed for continuous pasta and macaroni extrusion. Manufactured with SS-304 food-grade contact materials, water-cooled extrusion barrel, and electronic variable-speed rotating cutter.',
        specs: [
            { label: 'Production Output', value: '100 to 150 kg/hour (finished pasta)' },
            { label: 'Electric Power', value: '15 HP (11 kW) / 415V / 3-Phase' },
            { label: 'Screw & Barrel Material', value: 'Hardened Nitrided Alloy with SS-304 Sleeve' },
            { label: 'Extrusion Dies Supported', value: 'Penne, Elbow Macaroni, Fusilli, Shells' },
            { label: 'Cooling System', value: 'Integrated Chilled Water Circulation Jacket' },
            { label: 'Dough Vat Capacity', value: '35 kg batch vacuum mixing chamber' },
            { label: 'Warranty & Support', value: '1-Year Comprehensive Warranty + Pan-India Service' }
        ]
    },
    'APEX-EXT-300': {
        title: 'Pasta Making Machines (Continuous Commercial)',
        model: 'PASTAPRO-EXT-300',
        category: 'extruder',
        priceRange: '₹12,00,000 + GST',
        capacity: '250 - 300 kg/hour',
        description: 'Advanced dual-vat continuous pasta production plant. Equipped with automated water and semolina dosing, de-aeration vacuum channel, and touchscreen control panel.',
        specs: [
            { label: 'Production Output', value: '250 to 300 kg/hour' },
            { label: 'Motor Power', value: '28 HP (21 kW) / 415V 50Hz' },
            { label: 'Vacuum Extraction', value: 'Built-in liquid ring pump (-0.08 MPa)' },
            { label: 'Die Diameter', value: '180 mm quick-clamp bronze head' },
            { label: 'Control Interface', value: 'Siemens / Delta Digital Touchscreen PLC' },
            { label: 'Warranty', value: '12 Months Complete Guarantee' }
        ]
    },
    'APEX-RAV-80': {
        title: 'Ravioli & Filled Pasta Making Machine',
        model: 'PASTAPRO-RAV-80',
        category: 'ravioli',
        priceRange: '₹6,50,000 + GST',
        capacity: '60 - 90 kg/hour',
        description: 'Precision automated double-sheet ravioli machine. Accepts various fillings (vegetables, cheese, meat) with adjustable dosing piston, interchangeable moulding rollers, and automatic scrap separator.',
        specs: [
            { label: 'Production Speed', value: '60 to 90 kg/hour' },
            { label: 'Sheet Width', value: '160 mm dual calibrated sheet rollers' },
            { label: 'Filling System', value: 'Continuous piston pump with variable volume' },
            { label: 'Power Rating', value: '3.5 HP (2.6 kW) / 220V or 415V' },
            { label: 'Sanitary Standard', value: 'Full Food-Grade SS-304 washdown design' },
            { label: 'Shapes Supported', value: 'Square, Round, Half-Moon, Triangle' }
        ]
    },
    'APEX-DRY-5T': {
        title: 'Pasta Drying Chamber',
        model: 'PASTAPRO-DRY-5T',
        category: 'dryer',
        priceRange: '₹7,50,000 + GST',
        capacity: '300 - 500 kg/batch',
        description: 'Energy-efficient multi-tier circulation drying room for uniform moisture extraction down to 12.5%. Features digital humidity expulsion sensors, insulated 100mm panels, and bi-directional air blowers.',
        specs: [
            { label: 'Drying Capacity', value: '300 to 500 kg per drying cycle' },
            { label: 'Tray Capacity', value: '100 to 120 Food-Grade Wooden/SS Trays' },
            { label: 'Heating Method', value: 'Electric Fin Heaters / Gas Burner / Steam Coil' },
            { label: 'Circulation Fans', value: '4 x High-Volume Reversible Axial Blowers' },
            { label: 'Thermal Insulation', value: 'High-Density Rockwool (Cold Outer Shell)' },
            { label: 'Power Consumption', value: '12 kW to 18 kW' }
        ]
    },
    'APEX-PACK-10H': {
        title: 'Automatic Packaging Machine',
        model: 'PASTAPRO-PACK-10H',
        category: 'packaging',
        priceRange: '₹6,80,000 + GST',
        capacity: '45 - 65 Packets/min',
        description: 'Computerized combination 10-head multi-weighed vertical form-fill-seal (VFFS) machine. Specially configured for fragile pasta and macaroni to prevent edge chipping.',
        specs: [
            { label: 'Packaging Speed', value: '45 to 65 pouches/minute' },
            { label: 'Weighing Accuracy', value: '± 0.5g to 1.0g' },
            { label: 'Pouch Sizes', value: '100g, 200g, 500g, 1kg pillows & gussets' },
            { label: 'Flushing Feature', value: 'Nitrogen gas flushing ready' },
            { label: 'Power Rating', value: '4.5 kW' }
        ]
    }
};

// ==========================================================================
// INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    initEstimator();
    initMobileDrawer();
    initRfqEngine();
    initSearch();
});

// 1. Mobile Drawer
function initMobileDrawer() {
    const toggle = document.getElementById('mobileNavToggle');
    const drawer = document.getElementById('mobileDrawer');
    if (toggle && drawer) {
        toggle.addEventListener('click', () => {
            drawer.classList.toggle('hidden');
        });
    }
}

// 2. Search Functionality
function initSearch() {
    const searchInputs = [
        document.getElementById('machineSearchInput'),
        document.getElementById('mobileSearchInput')
    ];

    searchInputs.forEach(input => {
        if (!input) return;
        input.addEventListener('keyup', (e) => {
            if (e.key === 'Enter' || input.value.length > 2) {
                const term = input.value.toLowerCase();
                const matchedKey = Object.keys(machineryData).find(key => {
                    const item = machineryData[key];
                    return item.title.toLowerCase().includes(term) ||
                           item.category.toLowerCase().includes(term) ||
                           item.description.toLowerCase().includes(term);
                });

                if (matchedKey) {
                    openDetailModal(matchedKey);
                } else {
                    const featuredSection = document.getElementById('featured');
                    if (featuredSection) featuredSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// 3. Technical Specs Modal
function openDetailModal(key) {
    const item = machineryData[key];
    if (!item) return;

    document.getElementById('modalMachineTitle').textContent = item.title;
    document.getElementById('modalMachineCode').textContent = `${item.model} • ${item.priceRange}`;
    document.getElementById('modalMachineDesc').textContent = item.description;

    const tbody = document.getElementById('modalSpecsTableBody');
    tbody.innerHTML = '';

    item.specs.forEach((spec, i) => {
        const tr = document.createElement('tr');
        tr.className = i % 2 === 0 ? 'bg-white' : 'bg-slate-50';
        tr.innerHTML = `
            <td class="px-4 py-2 font-bold text-slate-700 w-1/3">${spec.label}</td>
            <td class="px-4 py-2 text-slate-800">${spec.value}</td>
        `;
        tbody.appendChild(tr);
    });

    const quoteBtn = document.getElementById('modalQuoteActionBtn');
    quoteBtn.onclick = () => {
        closeDetailModal();
        openQuoteModal(`${item.title} (${item.model})`);
    };

    document.getElementById('detailModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeDetailModal() {
    document.getElementById('detailModal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// 4. Quick Quote Modal
let activeQuoteTarget = 'PastaPro Commercial Machinery';

function openQuoteModal(name) {
    activeQuoteTarget = name || 'PastaPro Machinery';
    document.getElementById('quickQuoteMachineName').textContent = activeQuoteTarget;
    document.getElementById('quickQuoteModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeQuoteModal() {
    document.getElementById('quickQuoteModal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// 5. Video Demo Modal
function openVideoModal(url) {
    const iframe = document.getElementById('videoIframe');
    iframe.src = url || 'https://www.youtube.com/embed/dQw4w9WgXcQ';
    document.getElementById('videoModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
    document.getElementById('videoIframe').src = '';
    document.getElementById('videoModal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// 6. Capacity & Factory Estimator
function initEstimator() {
    const slider = document.getElementById('capacitySlider');
    const display = document.getElementById('capacityValueDisplay');
    const shiftBtns = document.querySelectorAll('.shift-btn');
    
    let shift = 8;

    shiftBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            shiftBtns.forEach(b => {
                b.classList.remove('active', 'bg-brand-gold', 'text-brand-navy');
                b.classList.add('bg-white/10', 'text-slate-300');
            });
            btn.classList.add('active', 'bg-brand-gold', 'text-brand-navy');
            btn.classList.remove('bg-white/10', 'text-slate-300');
            shift = parseInt(btn.getAttribute('data-shift')) || 8;
            calculate();
        });
    });

    slider.addEventListener('input', () => {
        display.textContent = `${slider.value} kg / hr`;
        calculate();
    });

    function calculate() {
        const hourly = parseInt(slider.value);
        const dailyTons = ((hourly * shift) / 1000).toFixed(1);

        document.getElementById('calcDailyOutput').textContent = `${dailyTons} Tons / Day (${shift} hrs)`;

        let model = 'PastaPro Extruder 120';
        let area = '1,200 - 1,500 Sq. Ft';
        let power = '18 - 25 HP (3-Phase)';
        let price = '₹5,00,000 - ₹8,00,000 + GST';

        if (hourly <= 150) {
            model = 'PastaPro Extruder 120 (Compact)';
            area = '1,200 - 1,500 Sq. Ft';
            power = '15 - 20 HP';
            price = '₹5,00,000 + GST';
        } else if (hourly <= 350) {
            model = 'PastaPro Commercial Line 250';
            area = '1,800 - 2,500 Sq. Ft';
            power = '35 - 45 HP';
            price = '₹22,00,000 + GST';
        } else if (hourly <= 600) {
            model = 'PastaPro Continuous Line 500';
            area = '2,800 - 3,500 Sq. Ft';
            power = '55 - 75 HP';
            price = '₹32,00,000 + GST';
        } else {
            model = 'PastaPro Enterprise Mega Plant 1000';
            area = '4,500 - 5,500 Sq. Ft';
            power = '85 - 110 HP';
            price = '₹45,00,000 - ₹50,00,000+ + GST';
        }

        document.getElementById('calcModel').textContent = model;
        document.getElementById('calcArea').textContent = area;
        document.getElementById('calcPower').textContent = power;
        document.getElementById('calcPrice').textContent = price;
    }

    const calcBtn = document.getElementById('calcQuoteBtn');
    if (calcBtn) {
        calcBtn.addEventListener('click', () => {
            const msg = document.getElementById('rfqMessage');
            if (msg) {
                msg.value = `Capacity Sizing: ${slider.value} kg/hr (${shift}-hour shift daily). Please share quotation and factory CAD drawings.`;
            }
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        });
    }

    calculate();
}

// 7. RFQ & WhatsApp Submissions
function initRfqEngine() {
    const phoneNumber = "919876543210";

    const rfqForm = document.getElementById('rfqForm');
    const rfqWhatsApp = document.getElementById('whatsappSubmitBtn');

    if (rfqForm) {
        rfqForm.addEventListener('submit', (e) => {
            e.preventDefault();
            document.getElementById('formSuccessAlert').classList.remove('hidden');
            rfqForm.reset();
        });
    }

    if (rfqWhatsApp) {
        rfqWhatsApp.addEventListener('click', () => {
            const name = document.getElementById('rfqName').value.trim() || 'Customer';
            const phone = document.getElementById('rfqPhone').value.trim() || 'N/A';
            const city = document.getElementById('rfqCity').value.trim() || 'India';
            const machine = document.getElementById('rfqCapacity').value;
            const message = document.getElementById('rfqMessage').value.trim() || 'Please share detailed quotation & video link.';

            const text = `*New Machinery Inquiry - PastaPro Machines*%0A%0A` +
                         `*Name:* ${encodeURIComponent(name)}%0A` +
                         `*Phone:* ${encodeURIComponent(phone)}%0A` +
                         `*Location:* ${encodeURIComponent(city)}%0A` +
                         `*Machine:* ${encodeURIComponent(machine)}%0A` +
                         `*Message:* ${encodeURIComponent(message)}`;

            window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
        });
    }

    const qqForm = document.getElementById('quickQuoteForm');
    const qqWhatsApp = document.getElementById('qqWhatsAppBtn');

    if (qqForm) {
        qqForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert(`Thank you! Your quotation request for "${activeQuoteTarget}" has been recorded.`);
            closeQuoteModal();
            qqForm.reset();
        });
    }

    if (qqWhatsApp) {
        qqWhatsApp.addEventListener('click', () => {
            const name = document.getElementById('qqName').value.trim() || 'Customer';
            const phone = document.getElementById('qqPhone').value.trim() || 'N/A';
            const city = document.getElementById('qqCity').value.trim() || 'India';

            const text = `*Inquiry - PastaPro Machines*%0A%0A` +
                         `*Machine:* ${encodeURIComponent(activeQuoteTarget)}%0A` +
                         `*Name:* ${encodeURIComponent(name)}%0A` +
                         `*Phone:* ${encodeURIComponent(phone)}%0A` +
                         `*City:* ${encodeURIComponent(city)}%0A` +
                         `Please share latest quotation & technical datasheet.`;

            window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
            closeQuoteModal();
        });
    }
}

// Background click closes modal
window.addEventListener('click', (e) => {
    if (e.target === document.getElementById('detailModal')) closeDetailModal();
    if (e.target === document.getElementById('quickQuoteModal')) closeQuoteModal();
    if (e.target === document.getElementById('videoModal')) closeVideoModal();
});
