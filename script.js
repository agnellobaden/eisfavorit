// Scroll to top on page load/refresh
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

// Only scroll to top on actual page refresh, not on browser back/forward
let isPageRefresh = (performance.navigation && performance.navigation.type === 1) ||
                    (performance.getEntriesByType('navigation')[0] &&
                     performance.getEntriesByType('navigation')[0].type === 'reload');

if (isPageRefresh) {
    window.scrollTo(0, 0);
}

window.addEventListener('load', () => {
    if (isPageRefresh) {
        window.scrollTo(0, 0);
    }
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.getElementById('nav-menu');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
        });
    });
}

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {
        // Close all other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
            }
        });

        // Toggle current item
        item.classList.toggle('active');
    });
});

// Cookie Consent
const cookieConsent = document.getElementById('cookie-consent');
const acceptCookies = document.getElementById('accept-cookies');
const declineCookies = document.getElementById('decline-cookies');

// Check if user has already made a choice
const cookieChoice = localStorage.getItem('cookieConsent');

if (!cookieChoice) {
    // Show cookie banner after 1 second
    setTimeout(() => {
        cookieConsent.classList.add('show');
    }, 1000);
}

acceptCookies.addEventListener('click', () => {
    localStorage.setItem('cookieConsent', 'accepted');
    cookieConsent.classList.remove('show');
    enableTracking();
});

declineCookies.addEventListener('click', () => {
    localStorage.setItem('cookieConsent', 'declined');
    cookieConsent.classList.remove('show');
    disableTracking();
});

function enableTracking() {
    // Enable Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('consent', 'update', {
            'analytics_storage': 'granted'
        });
    }

    // Enable Microsoft Clarity
    if (typeof clarity !== 'undefined') {
        clarity('consent');
    }
}

function disableTracking() {
    // Disable Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('consent', 'update', {
            'analytics_storage': 'denied'
        });
    }
}

// If user already accepted, enable tracking
if (cookieChoice === 'accepted') {
    enableTracking();
} else if (cookieChoice === 'declined') {
    disableTracking();
}

// Multi-Step Form Handling
const multiStepForm = document.getElementById('multi-step-form');
const formSteps = document.querySelectorAll('.form-step');
const progressSteps = document.querySelectorAll('.progress-step');
const nextButtons = document.querySelectorAll('.btn-next');
const prevButtons = document.querySelectorAll('.btn-prev');

let currentStep = 1;

// Next button click
nextButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (validateStep(currentStep)) {
            currentStep++;
            updateFormSteps();
        }
    });
});

// Previous button click
prevButtons.forEach(button => {
    button.addEventListener('click', () => {
        currentStep--;
        updateFormSteps();
    });
});

// Validate current step
function validateStep(step) {
    const currentFormStep = document.querySelector(`.form-step[data-step="${step}"]`);
    const inputs = currentFormStep.querySelectorAll('input[required], select[required]');
    let valid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#ff0000';
            valid = false;
            setTimeout(() => {
                input.style.borderColor = '#e0e0e0';
            }, 2000);
        }
    });

    if (!valid) {
        alert('Bitte fülle alle Pflichtfelder (*) aus.');
    }

    return valid;
}

// Update form steps
function updateFormSteps() {
    // Update form steps visibility
    formSteps.forEach((step, index) => {
        if (index + 1 === currentStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });

    // Update progress bar
    progressSteps.forEach((step, index) => {
        if (index + 1 < currentStep) {
            step.classList.add('completed');
            step.classList.remove('active');
        } else if (index + 1 === currentStep) {
            step.classList.add('active');
            step.classList.remove('completed');
        } else {
            step.classList.remove('active', 'completed');
        }
    });

    // Scroll to top of form
    document.querySelector('.multi-step-form-container').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Form submission
if (multiStepForm) {
    multiStepForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = multiStepForm.querySelector('.btn-submit');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Wird gesendet...';
        submitBtn.disabled = true;

        const formData = new FormData(multiStepForm);
        const templateParams = {
            from_name: formData.get('from_name'),
            from_email: formData.get('from_email'),
            phone_number: formData.get('phone_number'),
            event_type: formData.get('event_type'),
            event_date: formData.get('event_date'),
            event_time: formData.get('event_time'),
            guest_count: formData.get('guest_count'),
            event_street: formData.get('event_street'),
            event_house_number: formData.get('event_house_number'),
            event_zip_code: formData.get('event_zip_code'),
            event_city: formData.get('event_city'),
            message: formData.get('message')
        };

        // HIER DEINE SERVICE ID, TEMPLATE ID UND PUBLIC KEY EINTRAGEN
        emailjs.send('service_bei4hvx', 'template_6aq2k69', templateParams, '3idcaupgKClKxWvX8')
            .then(() => {
                // 2. Bestätigungs-Email an den Kunden senden
                const confirmationParams = {
                    to_name: formData.get('from_name'),
                    to_email: formData.get('from_email'),
                    from_email: 'eisfavorit@gmail.com', // This is YOUR email for the FROM field
                    event_type: formData.get('event_type'),
                    event_date: formData.get('event_date'),
                    event_time: formData.get('event_time'),
                    guest_count: formData.get('guest_count'),
                    event_city: formData.get('event_city'),
                    reply_to: 'eisfavorit@gmail.com',
                    // Additional fields for a nice confirmation
                    event_street: formData.get('event_street'),
                    event_house_number: formData.get('event_house_number'),
                    event_zip_code: formData.get('event_zip_code'),
                    message: formData.get('message'),
                    phone_number: formData.get('phone_number')
                };

                // Bestätigungs-Template (template_1ioy7xg is the confirmation template)
                emailjs.send('service_bei4hvx', 'template_1ioy7xg', confirmationParams, '3idcaupgKClKxWvX8')
                    .then(() => {
                        console.log('Bestätigungs-Email erfolgreich gesendet');
                    })
                    .catch(err => {
                        console.warn('Bestätigungs-Email konnte nicht gesendet werden:', err);
                        // Still show success to user even if confirmation fails
                    });

                // Show success message
                multiStepForm.style.display = 'none';
                document.querySelector('.form-progress').style.display = 'none';
                document.getElementById('form-success').style.display = 'block';

                // Track form submission
                if (typeof gtag !== 'undefined' && cookieChoice === 'accepted') {
                    gtag('event', 'form_submission', {
                        'event_category': 'contact',
                        'event_label': 'multi_step_form',
                        'event_value': formData.get('event_type')
                    });
                }
            }, (error) => {
                console.error('FAILED...', error);
                const errorMsg = error.text || error.message || JSON.stringify(error);
                alert('Fehler beim Senden: ' + errorMsg + '\n\nBitte überprüfen Sie die Console für mehr Details.');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // Don't prevent default for empty or hash-only links
        if (href === '#' || href === '#!') {
            return;
        }

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Track page views
if (typeof gtag !== 'undefined' && cookieChoice === 'accepted') {
    gtag('event', 'page_view', {
        'page_title': document.title,
        'page_location': window.location.href,
        'page_path': window.location.pathname
    });
}

// Track outbound links
document.querySelectorAll('a[href^="http"]').forEach(link => {
    // Skip internal links
    if (!link.href.includes(window.location.hostname)) {
        link.addEventListener('click', function() {
            if (typeof gtag !== 'undefined' && cookieChoice === 'accepted') {
                gtag('event', 'click', {
                    'event_category': 'outbound',
                    'event_label': this.href,
                    'transport_type': 'beacon'
                });
            }
        });
    }
});

// Track phone clicks
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', function() {
        if (typeof gtag !== 'undefined' && cookieChoice === 'accepted') {
            gtag('event', 'phone_click', {
                'event_category': 'contact',
                'event_label': this.href
            });
        }
    });
});

// Add active state to navigation on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Ice Cream Event Planner
let plannerState = {
    guests: 50,
    scoops: 2,
    location: '',
    selectedFlavors: [],
    basePrice: 1.80, // Price per scoop
    deliveryFee: 0, // Erste 5 km kostenlos
    distance: 0,
    distanceCalculated: false,
    map: null,
    routeLayer: null,
    markers: []
};

// Origin address for distance calculation
const ORIGIN_ADDRESS = 'Favoritstraße 11, 76456 Kuppenheim, Deutschland';

// Guest Controls
const guestSlider = document.getElementById('guest-slider');
const guestNumber = document.getElementById('guest-number');
const guestMinus = document.getElementById('guest-minus');
const guestPlus = document.getElementById('guest-plus');

if (guestSlider && guestNumber) {
    guestSlider.addEventListener('input', (e) => {
        plannerState.guests = parseInt(e.target.value);
        guestNumber.textContent = plannerState.guests;
        updateCalculations();
    });

    guestMinus.addEventListener('click', () => {
        const currentValue = parseInt(guestSlider.value);
        if (currentValue > 10) {
            guestSlider.value = currentValue - 10;
            plannerState.guests = currentValue - 10;
            guestNumber.textContent = plannerState.guests;
            updateCalculations();
        }
    });

    guestPlus.addEventListener('click', () => {
        const currentValue = parseInt(guestSlider.value);
        if (currentValue < 500) {
            guestSlider.value = currentValue + 10;
            plannerState.guests = currentValue + 10;
            guestNumber.textContent = plannerState.guests;
            updateCalculations();
        }
    });
}

// Scoops Selection
const scoopButtons = document.querySelectorAll('.scoop-btn');
scoopButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        scoopButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        plannerState.scoops = parseInt(btn.getAttribute('data-scoops'));
        updateCalculations();
    });
});

// Ice Cream Flavor Selection
const flavorItems = document.querySelectorAll('.eissorte-item');
const selectedCountSpan = document.getElementById('selected-count');

flavorItems.forEach(item => {
    item.addEventListener('click', () => {
        const flavor = item.getAttribute('data-sorte');

        if (item.classList.contains('selected')) {
            // Deselect
            item.classList.remove('selected');
            plannerState.selectedFlavors = plannerState.selectedFlavors.filter(f => f !== flavor);
        } else {
            // Select (if less than 3)
            if (plannerState.selectedFlavors.length < 3) {
                item.classList.add('selected');
                plannerState.selectedFlavors.push(flavor);
            } else {
                alert('Sie können maximal 3 Wunschsorten auswählen!');
            }
        }

        selectedCountSpan.textContent = plannerState.selectedFlavors.length;
    });
});

// Location Input with auto-suggestions and improvements
const locationInput = document.getElementById('location-input');
const locationSearchBtn = document.querySelector('.location-search-btn');

// Popular cities in the region for quick selection
const popularLocations = [
    'Rastatt', 'Baden-Baden', 'Gaggenau', 'Bühl', 'Bischweiler',
    'Ettlingen', 'Karlsruhe', 'Gernsbach', 'Malsch', 'Muggensturm'
];

if (locationInput) {
    // Update state on input
    locationInput.addEventListener('input', (e) => {
        plannerState.location = e.target.value;

        // If the field is cleared, reset the delivery info
        if (!e.target.value) {
            document.getElementById('delivery-info').textContent = 'Standort fehlt';
            plannerState.distanceCalculated = false;
            plannerState.distance = 0;
            plannerState.deliveryFee = 20;
            updateCalculations();

            // Hide map if location is cleared
            const mapContainer = document.getElementById('map-container');
            if (mapContainer) {
                mapContainer.style.display = 'none';
            }
        }
    });

    // Allow Enter key to trigger search
    locationInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && plannerState.location) {
            e.preventDefault();
            calculateDistance(plannerState.location);
        }
    });

    // Add placeholder with examples
    locationInput.setAttribute('placeholder', 'z.B. Rastatt, Baden-Baden, oder Hauptstraße 1, Bühl');
}

if (locationSearchBtn) {
    locationSearchBtn.addEventListener('click', () => {
        if (plannerState.location) {
            calculateDistance(plannerState.location);
        } else {
            // Show helpful message with popular locations
            const locationList = popularLocations.slice(0, 5).join(', ');
            alert(`Bitte geben Sie einen Standort ein!\n\nBeliebte Orte in der Nähe:\n${locationList}\n\nOder geben Sie eine vollständige Adresse ein:\nz.B. "Hauptstraße 1, Rastatt"`);
        }
    });
}

// Initialize or update map
function initializeMap(originLat, originLon, destLat, destLon) {
    const mapContainer = document.getElementById('map-container');
    mapContainer.style.display = 'block';

    // If map doesn't exist, create it
    if (!plannerState.map) {
        plannerState.map = L.map('map-container').setView([48.82, 8.30], 10);

        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(plannerState.map);
    }

    // Clear existing markers and route
    plannerState.markers.forEach(marker => plannerState.map.removeLayer(marker));
    plannerState.markers = [];
    if (plannerState.routeLayer) {
        plannerState.map.removeLayer(plannerState.routeLayer);
    }

    // Add origin marker (Eisfavorite location)
    const originMarker = L.marker([originLat, originLon], {
        title: 'Eisfavorite Kuppenheim'
    }).addTo(plannerState.map);
    originMarker.bindPopup('<b>🍦 Eisfavorite</b><br>Favoritstraße 11<br>76456 Kuppenheim').openPopup();
    plannerState.markers.push(originMarker);

    // Add destination marker
    const destMarker = L.marker([destLat, destLon], {
        title: 'Ihr Event-Standort'
    }).addTo(plannerState.map);
    destMarker.bindPopup('<b>📍 Ihr Event</b><br>' + plannerState.location);
    plannerState.markers.push(destMarker);

    // Fit map to show both markers
    const bounds = L.latLngBounds([[originLat, originLon], [destLat, destLon]]);
    plannerState.map.fitBounds(bounds, { padding: [50, 50] });
}

// Calculate distance using OpenStreetMap (Nominatim) and OSRM (No API Key required)
async function calculateDistance(destination) {
    const deliveryInfoElement = document.getElementById('delivery-info');
    const originalText = deliveryInfoElement.textContent;
    const locationInput = document.getElementById('location-input');
    const searchBtn = document.querySelector('.location-search-btn');

    // Show loading state
    deliveryInfoElement.innerHTML = '<span style="color: #764ba2;">🔄 Berechne Entfernung...</span>';
    locationInput.disabled = true;
    searchBtn.disabled = true;
    searchBtn.textContent = '⏳';

    try {
        // Clean and prepare the destination query
        let cleanDestination = destination.trim();

        // Add Germany if not already included and no country specified
        if (!cleanDestination.toLowerCase().includes('deutschland') &&
            !cleanDestination.toLowerCase().includes('germany') &&
            !cleanDestination.toLowerCase().includes('de')) {
            cleanDestination += ', Deutschland';
        }

        console.log('Searching for:', cleanDestination);

        // 1. Geocode Origin (Kuppenheim) - Use fixed coordinates as fallback
        const originCoords = { lat: '48.8241', lon: '8.3087' }; // Kuppenheim coordinates

        // Try to geocode destination with better error handling
        const destQuery = encodeURIComponent(cleanDestination);
        const destResponse = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${destQuery}&limit=5&countrycodes=de&accept-language=de`,
            {
                headers: {
                    'User-Agent': 'Eisfavorite-Website'
                }
            }
        );

        if (!destResponse.ok) {
            throw new Error(`Geocoding failed: ${destResponse.status}`);
        }

        const destResults = await destResponse.json();
        console.log('Geocoding results:', destResults);

        if (!destResults || destResults.length === 0) {
            // Try alternative search without street number
            const simplifiedQuery = cleanDestination.replace(/\d+,?\s*/, ''); // Remove numbers
            const altResponse = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(simplifiedQuery)}&limit=5&countrycodes=de`,
                {
                    headers: {
                        'User-Agent': 'Eisfavorite-Website'
                    }
                }
            );

            const altResults = await altResponse.json();
            if (!altResults || altResults.length === 0) {
                throw new Error('Adresse nicht gefunden');
            }

            var dest = altResults[0];
        } else {
            var dest = destResults[0];
        }

        console.log('Using destination:', dest.display_name, dest.lat, dest.lon);

        // 2. Calculate Distance with OSRM
        const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${originCoords.lon},${originCoords.lat};${dest.lon},${dest.lat}?overview=full&geometries=geojson`;

        console.log('Routing URL:', osrmUrl);
        const routeResponse = await fetch(osrmUrl);

        if (!routeResponse.ok) {
            throw new Error(`Routing failed: ${routeResponse.status}`);
        }

        const routeRes = await routeResponse.json();
        console.log('Route result:', routeRes);

        if (routeRes.code === 'Ok' && routeRes.routes && routeRes.routes.length > 0) {
            const route = routeRes.routes[0];
            const distanceInMeters = route.distance;
            const distanceInKm = distanceInMeters / 1000;
            const durationInSeconds = route.duration;
            const durationInMinutes = Math.round(durationInSeconds / 60);

            // Update planner state
            plannerState.distance = distanceInKm;
            plannerState.distanceCalculated = true;

            // Calculate delivery fee based on tiered pricing
            calculateDeliveryFee(distanceInKm);

            // Initialize or update map
            initializeMap(parseFloat(originCoords.lat), parseFloat(originCoords.lon),
                         parseFloat(dest.lat), parseFloat(dest.lon));

            // Draw route on map if we have geometry
            if (route.geometry && route.geometry.coordinates) {
                // Convert coordinates from [lon, lat] to [lat, lon] for Leaflet
                const routeCoords = route.geometry.coordinates.map(coord => [coord[1], coord[0]]);
                plannerState.routeLayer = L.polyline(routeCoords, {
                    color: '#764ba2',
                    weight: 4,
                    opacity: 0.7
                }).addTo(plannerState.map);
            }

            // Update delivery info with more details
            deliveryInfoElement.innerHTML = `
                <span style="font-weight: bold; color: #10b981;">✓ ${plannerState.deliveryFee} €</span>
                <br>
                <span style="font-size: 12px; color: #666;">
                    ${distanceInKm.toFixed(1)} km | ~${durationInMinutes} Min. Fahrt
                </span>
            `;

            // Update calculations
            updateCalculations();

            // Show success notification (less intrusive)
            const notification = document.createElement('div');
            notification.className = 'distance-notification';
            notification.innerHTML = `
                <div style="position: fixed; top: 20px; right: 20px; background: #10b981; color: white;
                            padding: 15px 20px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                            z-index: 10000; animation: slideIn 0.3s ease;">
                    <strong>✓ Entfernung berechnet!</strong><br>
                    ${distanceInKm.toFixed(1)} km • Anfahrt: ${plannerState.deliveryFee} €
                </div>
            `;
            document.body.appendChild(notification);
            setTimeout(() => notification.remove(), 3000);
        } else {
            throw new Error('Keine Route gefunden');
        }
    } catch (error) {
        console.error('Distance calculation error:', error);

        // Try fallback: Use a simple estimate based on known cities
        const knownCities = {
            'rastatt': { km: 12, fee: 45 },
            'baden-baden': { km: 18, fee: 45 },
            'gaggenau': { km: 8, fee: 45 },
            'bühl': { km: 15, fee: 45 },
            'bischweiler': { km: 8, fee: 45 },
            'ettlingen': { km: 25, fee: 55 },
            'karlsruhe': { km: 35, fee: 65 },
            'gernsbach': { km: 12, fee: 45 },
            'malsch': { km: 20, fee: 55 },
            'muggensturm': { km: 6, fee: 20 },
            'kuppenheim': { km: 0, fee: 20 },
            'ötigheim': { km: 5, fee: 20 },
            'bietigheim': { km: 7, fee: 45 },
            'durmersheim': { km: 10, fee: 45 },
            'rheinmünster': { km: 20, fee: 55 }
        };

        // Check if destination contains any known city
        const destinationLower = destination.toLowerCase();
        let fallbackUsed = false;

        for (const [city, data] of Object.entries(knownCities)) {
            if (destinationLower.includes(city)) {
                // Use fallback data
                plannerState.distance = data.km;
                plannerState.deliveryFee = data.fee;
                plannerState.distanceCalculated = true;
                fallbackUsed = true;

                deliveryInfoElement.innerHTML = `
                    <span style="font-weight: bold; color: #f59e0b;">≈ ${data.fee} €</span>
                    <br>
                    <span style="font-size: 12px; color: #666;">
                        ca. ${data.km} km (geschätzt)
                    </span>
                `;

                updateCalculations();

                // Show info message
                const notification = document.createElement('div');
                notification.className = 'distance-notification';
                notification.innerHTML = `
                    <div style="position: fixed; top: 20px; right: 20px; background: #f59e0b; color: white;
                                padding: 15px 20px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                                z-index: 10000; animation: slideIn 0.3s ease;">
                        <strong>⚠ Geschätzte Entfernung</strong><br>
                        ${city.charAt(0).toUpperCase() + city.slice(1)}: ca. ${data.km} km • Anfahrt: ${data.fee} €
                    </div>
                `;
                document.body.appendChild(notification);
                setTimeout(() => notification.remove(), 4000);

                break;
            }
        }

        if (!fallbackUsed) {
            // No fallback available - use default
            deliveryInfoElement.innerHTML = `
                <span style="color: #666;">⚠ Manuelle Eingabe</span>
                <br>
                <span style="font-size: 12px; color: #666;">
                    Standardpreis: 20-65 €
                </span>
            `;

            // Show help message
            const errorMsg = 'Die automatische Berechnung ist momentan nicht verfügbar.\n\n' +
                           'Für diese Städte haben wir Pauschalpreise:\n' +
                           '• Kuppenheim, Ötigheim: 20€\n' +
                           '• Gaggenau, Bischweiler: 45€\n' +
                           '• Rastatt, Baden-Baden: 45€\n' +
                           '• Bühl, Gernsbach: 45€\n' +
                           '• Ettlingen, Malsch: 55€\n' +
                           '• Karlsruhe: 65€\n\n' +
                           'Bitte kontaktieren Sie uns für ein genaues Angebot!';

            alert(errorMsg);
        }
    } finally {
        // Re-enable inputs
        locationInput.disabled = false;
        searchBtn.disabled = false;
        searchBtn.textContent = '🔍';
    }
}

// Calculate delivery fee based on tiered pricing
// 0–5 km: kostenlos
// Ab 6 km: 45 €
// Jede weitere angefangene 10 km: +10 €
function calculateDeliveryFee(distanceInKm) {
    if (distanceInKm <= 5) {
        // Erste 5 km: kostenlos
        plannerState.deliveryFee = 0;
    } else {
        // Ab 6 km: 45€ Pauschale + 10€ je weitere 10 km
        const additionalDistance = distanceInKm - 6;
        const additionalFee = Math.floor(additionalDistance / 10) * 10;
        plannerState.deliveryFee = 45 + additionalFee;
    }
}

// Update Calculations
function updateCalculations() {
    const portions = plannerState.guests * plannerState.scoops;
    const baseTotal = portions * plannerState.basePrice;
    const total = baseTotal + plannerState.deliveryFee;

    // Calculate minimum event duration (roughly 2 minutes per 10 portions)
    const duration = Math.ceil(portions / 10) * 2;

    // Update display
    document.getElementById('total-portions').textContent = portions;

    // Display delivery fee with distance info if calculated
    if (plannerState.distanceCalculated && plannerState.distance > 0) {
        document.getElementById('delivery-info').textContent = `${plannerState.deliveryFee} € (${plannerState.distance.toFixed(1)} km)`;
    } else {
        document.getElementById('delivery-info').textContent = `${plannerState.deliveryFee} €`;
    }

    document.getElementById('total-price').textContent = `${total.toFixed(0)} €`;
    document.getElementById('event-duration').textContent = `${duration} Min.`;
}

// Submit Button
const submitButton = document.querySelector('.btn-planer-submit');
if (submitButton) {
    submitButton.addEventListener('click', () => {
        // Validate selections
        if (!plannerState.location) {
            alert('Bitte geben Sie einen Standort ein!');
            return;
        }

        // Scroll to contact form
        const contactSection = document.getElementById('kontakt');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

            // Pre-fill some form data
            setTimeout(() => {
                const guestsInput = document.querySelector('input[name="guest_count"]');
                if (guestsInput) {
                    guestsInput.value = plannerState.guests;
                }

                const locationFormInput = document.querySelector('input[name="event_city"]');
                if (locationFormInput) {
                    locationFormInput.value = plannerState.location;
                }

                const messageTextarea = document.querySelector('textarea[name="message"]');
                if (messageTextarea && plannerState.selectedFlavors.length > 0) {
                    const flavorsText = `Wunschsorten: ${plannerState.selectedFlavors.join(', ')}`;
                    messageTextarea.value = `${flavorsText}\nKugeln pro Gast: ${plannerState.scoops}\n\n`;
                }
            }, 500);
        }
    });
}

// Initialize calculations
updateCalculations();