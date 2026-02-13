const CONFIG = {
    brand: {
        name: "SmritiAI",
        tagline: "AI Chatbots That Remember Your Website",
        description: "SmritiAI turns your website into a 24/7 AI assistant trained only on your content."
    },
    cta: {
        primary: "Request Free Demo",
        secondary: "See How It Works"
    },
    pricing: [
        {
            name: "Starter",
            price: "5k one time support",
            features: [
                "Up to 50 pages indexed",
                "1,0000 monthly chats",
                "Email support",
                "Basic analytics"
            ]
        },
        {
            name: "Growth",
            price: "10k half yearly supprt",
            features: [
                "Up to 500 pages indexed",
                "10,000 monthly chats",
                "Priority support",
                "Advanced analytics",
                "Custom branding"
            ]
        },
        {
            name: "Enterprise",
            price: "100k",
            features: [
                "Unlimited pages",
                "Unlimited chats",
                "24/7 Dedicated support",
                "Full API access",
                "SLA uptime guarantee"
            ]
        }
    ],
    contact: {
        email: "support.smritiai@gmail.com",
        phone: "+91 6386853780",
        whatsapp: "https://wa.me/916386853780",
        formEndpoint: "#" // Replace with your backend endpoint or service like Formspree
    },
    socials: {
        twitter: "#",
        linkedin: "#",
        github: "#"
    },
    year: new Date().getFullYear()
};

// Export for use in global scope
window.SITE_CONFIG = CONFIG;
