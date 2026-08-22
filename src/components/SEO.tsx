import React, { useEffect } from 'react';
import { useSettings } from '../context/SettingsContext';

interface SEOProps {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  structuredData?: Record<string, any>;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  canonicalUrl,
  structuredData
}) => {
  const { settings } = useSettings();

  const siteTitle = title
    ? `${title} | ${settings.businessName}`
    : settings.seoDefaultTitle || `${settings.businessName} - Skardu & Gilgit-Baltistan Tours`;

  const metaDescription =
    description ||
    settings.seoDefaultDescription ||
    'Official travel company based in Gamba Skardu offering tour packages, airline tickets, hotels, and 4x4 transport across Gilgit-Baltistan.';

  useEffect(() => {
    document.title = siteTitle;

    // Meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', metaDescription);
    } else {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      metaDesc.setAttribute('content', metaDescription);
      document.head.appendChild(metaDesc);
    }

    // OpenGraph Title
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', siteTitle);

    // OpenGraph Description
    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', metaDescription);

    // Structured Data JSON-LD
    let scriptTag = document.getElementById('json-ld-schema');
    if (structuredData) {
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = 'json-ld-schema';
        scriptTag.setAttribute('type', 'application/ld+json');
        document.head.appendChild(scriptTag);
      }
      scriptTag.textContent = JSON.stringify(structuredData);
    } else if (!scriptTag) {
      // Default TravelAgency schema
      scriptTag = document.createElement('script');
      scriptTag.id = 'json-ld-schema';
      scriptTag.setAttribute('type', 'application/ld+json');
      scriptTag.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'TravelAgency',
        name: settings.businessName,
        image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
        telephone: settings.phone,
        email: settings.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Main Bazar Gamba Skardu, First Floor HBL Bank Gamba',
          addressLocality: 'Skardu',
          addressRegion: 'Gilgit-Baltistan',
          addressCountry: 'PK'
        },
        url: window.location.origin
      });
      document.head.appendChild(scriptTag);
    }
  }, [siteTitle, metaDescription, structuredData, settings]);

  return null;
};
