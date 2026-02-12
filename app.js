document.addEventListener('DOMContentLoaded', () => {
    // 1. Load Content from CONFIG
    const config = window.SITE_CONFIG;
    if (!config) {
        console.error("Config not found!");
        return;
    }

    // Header & Hero
    // document.getElementById('brand-name').textContent = config.brand.name; // Now using image logo
    document.getElementById('footer-brand').textContent = config.brand.name;
    document.getElementById('hero-tagline').textContent = config.brand.tagline;
    document.getElementById('hero-desc').textContent = config.brand.description;

    // CTA Links
    const primaryCta = document.getElementById('primary-cta');
    const secondaryCta = document.getElementById('secondary-cta');
    const headerCta = document.getElementById('header-cta');

    if (primaryCta) primaryCta.textContent = config.cta.primary;
    if (secondaryCta) secondaryCta.textContent = config.cta.secondary;
    if (headerCta) headerCta.textContent = config.cta.primary;

    // Pricing
    const pricingGrid = document.getElementById('pricing-grid');
    if (pricingGrid) {
        config.pricing.forEach(plan => {
            const card = document.createElement('div');
            card.className = 'pricing-card';
            card.innerHTML = `
                <h3>${plan.name}</h3>
                <div class="price">${plan.price}</div>
                <ul>
                    ${plan.features.map(f => `<li>${f}</li>`).join('')}
                </ul>
                <a href="#contact" class="btn btn-outline" style="width: 100%; text-align: center;">Get Started</a>
            `;
            pricingGrid.appendChild(card);
        });
    }

    // Contact
    document.getElementById('contact-email').textContent = config.contact.email;
    document.getElementById('contact-phone').textContent = config.contact.phone;
    document.getElementById('footer-year').textContent = config.year;

    // Contact Form Redirection/Fallback
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = config.contact.email;
            const subject = "Website Inquiry - SmritiAI";
            const body = "Hi SmritiAI Team,\n\nI'm interested in learning more about your services.";
            window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        });
    }

    // Scroll Animations (Simple Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        section.classList.add('reveal');
        observer.observe(section);
    });
});

// Add extra styles for reveal effect
const style = document.createElement('style');
style.textContent = `
    .reveal {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.8s ease-out, transform 0.8s ease-out;
    }
    .fade-in {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);
