import React, { useEffect } from "react";
import { Navigation } from "../components/Navigation";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Solutions } from "../components/Solutions";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";
import { Lab } from "../components/Lab";
import { Team } from "../components/Team";
import { Businesses } from "../components/Businesses";


// TODO: Upgrade to react-helmet-async for better SEO management
export default function App() {

  // Embed Riley Agent Widget
  useEffect(() => {
    const agentId = "199d76a8-66f8-482e-9c45-256e147219e4";

    // Create and inject the RILEY_AGENT_ID script
    const configScript = document.createElement("script");
    configScript.innerHTML = `
      window.RILEY_AGENT_ID = "${agentId}";
      // Use the full path to the project in Databutton
      window.RILEY_API_URL = "https://www.rylei.ai";

      // Add debug functions to help diagnose what might be happening
      window.debugRileyWidget = () => {
        console.log('Debug Riley Widget:', {
          agentId: window.RILEY_AGENT_ID,
          apiUrl: window.RILEY_API_URL,
          fullEmbeddedChatUrl: window.RILEY_API_URL + '/embedded-chat?agentId=' + window.RILEY_AGENT_ID + '&contentOnly=true'
        });
      };
     
      console.log('Riley Widget Config:', {
        RILEY_AGENT_ID: window.RILEY_AGENT_ID,
        RILEY_API_URL: window.RILEY_API_URL
      });
    `;
    document.head.appendChild(configScript);

    // Create and inject the widget script (using debug version with more logs)
    const widgetScript = document.createElement("script");
    widgetScript.src =
      "https://static.databutton.com/public/493604f5-5c06-4a6e-9381-0cf9e767d0bc/widget8.js";
    document.head.appendChild(widgetScript);

    // Cleanup function
    return () => {
      // Check if scripts still exist before attempting removal
      if (document.head.contains(configScript)) {
        document.head.removeChild(configScript);
      }
      if (document.head.contains(widgetScript)) {
        document.head.removeChild(widgetScript);
      }

      // Also remove any elements the widget script may have created
      const buttonEl = document.getElementById("riley-chat-button");
      const containerEl = document.getElementById("riley-chat-container");
      // Check if elements exist before attempting removal
      if (buttonEl && document.body.contains(buttonEl)) {
        document.body.removeChild(buttonEl);
      }
      if (containerEl && document.body.contains(containerEl)) {
        document.body.removeChild(containerEl);
      }
    };
  }, []); // Empty dependency array ensures this runs only once on mount

  useEffect(() => {
    const handleInitialScroll = () => {
      if (window.location.hash === '#contact') {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
          // Adding a small delay to ensure the layout is stable
          setTimeout(() => {
            contactSection.scrollIntoView({ behavior: 'smooth' });
          }, 150); // Slightly more than NavLink's timeout
        }
      }
      // We could add more else if blocks here for other sections if needed
    };

    // Call it once on mount
    handleInitialScroll();

    // Optional: Listen for hash changes if needed for SPA-like behavior without full reloads
    // window.addEventListener('hashchange', handleInitialScroll);
    // return () => window.removeEventListener('hashchange', handleInitialScroll);
  }, []); // Empty dependency array ensures this runs only once on mount

  useEffect(() => {
    // Update document head
    document.title = "JUMP AI Technologies - Innovative AI Solutions";
    
    // Add meta tags
    const metaTags = [
      // Basic SEO
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { "http-equiv": "Content-Type", content: "text/html; charset=utf-8" },
      { name: "robots", content: "index, follow" },
      { name: "language", content: "English" },
      { name: "revisit-after", content: "7 days" },
      { name: "author", content: "JUMP AI Technologies" },
      { rel: "canonical", href: window.location.href },
      
      // Primary meta tags
      { name: "description", content: "Transform your business with innovative AI solutions from JUMP AI Technologies. We specialize in AI-driven content discovery, video tagging, and customer service automation." },
      { name: "keywords", content: "JUMP AI Technologies, AI Solutions for Business, Artificial Intelligence Services, Business AI Transformation, AI Content Discovery, AI Video Tagging, AI Customer Service Agent, AI Innovation Lab" },
      { property: "og:title", content: "JUMP AI Technologies - Innovative AI Solutions" },
      { property: "og:description", content: "Transform your business with cutting-edge AI solutions from JUMP AI Technologies." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://jumpai.com/og-image.jpg" },
      { property: "og:url", content: window.location.href },
      { property: "og:site_name", content: "JUMP AI Technologies" },
      { property: "og:locale", content: "en_US" },
      
      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "JUMP AI Technologies - Innovative AI Solutions" },
      { name: "twitter:description", content: "Transform your business with cutting-edge AI solutions from JUMP AI Technologies." },
      { name: "twitter:image", content: "https://jumpai.com/twitter-image.jpg" }
    ];

    // Add structured data
    const websiteSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "JUMP AI Technologies",
      "url": "https://jumpai.com",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://jumpai.com/search?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    };

    const organizationSchema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "JUMP AI Technologies",
      "description": "Innovative AI solutions for business transformation",
      "url": "https://jumpai.com",
      "logo": "https://jumpai.com/logo.png",
      "sameAs": [
        "https://twitter.com/jumpai",
        "https://linkedin.com/company/jumpai",
        "https://github.com/jumpai"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "customer service",
        "email": "contact@jumpai.com"
      },
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "US"
      },
      "offers": {
        "@type": "Offer",
        "name": "AI Solutions",
        "description": "Custom AI solutions for business optimization"
      }
    };

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [{
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://jumpai.com"
      }]
    };

    // Add meta tags to head
    metaTags.forEach(tag => {
      const meta = document.createElement('meta');
      Object.entries(tag).forEach(([key, value]) => {
        meta.setAttribute(key, value);
      });
      document.head.appendChild(meta);
    });

    // Add structured data scripts
    [websiteSchema, organizationSchema, breadcrumbSchema].forEach(schema => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.text = JSON.stringify(schema);
      document.head.appendChild(script);
    });

    // Add link tags
    const linkTags = [
      { rel: 'canonical', href: window.location.href }
    ];

    linkTags.forEach(tag => {
      const link = document.createElement('link');
      Object.entries(tag).forEach(([key, value]) => {
        link.setAttribute(key, value);
      });
      document.head.appendChild(link);
    });
    
    // Cleanup function
    return () => {
      metaTags.forEach(tag => {
        const selector = Object.entries(tag)
          .map(([key, value]) => `[${key}="${value}"]`)
          .join('');
        const element = document.querySelector(`meta${selector}`);
        if (element) element.remove();
      });
      const structuredData = document.querySelector('script[type="application/ld+json"]');
      if (structuredData) structuredData.remove();
    };
  }, []);


  return (
    <div className="min-h-screen flex flex-col bg-black" role="document" itemScope itemType="https://schema.org/WebPage">
      <header role="banner">
        <Header />
      </header>
      <main className="flex-grow pt-24" role="main">
        <Hero />
        <About />
        <Solutions />
        <Lab />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
