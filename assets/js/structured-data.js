
const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://oscaryasisjrbusiness.pages.dev/#business",
    "name": "OYJ Business",
    "url": "https://oscaryasisjrbusiness.pages.dev/",
    "description": "OYJ Business provides professional website design and development services for businesses.",
    "founder": {
        "@type": "Person",
        "name": "Oscar Yasis Jr.",
        "jobTitle": "Founder and Web Developer"
    },
    "address": {
        "@type": "PostalAddress",
        "addressLocality": "Danao City",
        "addressRegion": "Cebu",
        "addressCountry": "PH"
    },
    "areaServed": [
        {
            "@type": "City",
            "name": "Danao City"
        },
        {
            "@type": "AdministrativeArea",
            "name": "Cebu"
        },
        {
            "@type": "Country",
            "name": "Philippines"
        }
    ],
    "serviceType": [
        "Website Design",
        "Website Development",
        "Landing Page Design",
        "Portfolio Website Design",
        "Website Redesign"
    ]
};

const script = document.createElement("script");
script.type = "application/ld+json";
script.textContent = JSON.stringify(structuredData);

document.head.appendChild(script);
