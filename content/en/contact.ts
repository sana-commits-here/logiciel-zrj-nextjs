import type { ContactContent } from '../types';

const contact: ContactContent = {
  "meta": {
    "title": "Contact Logiciel ZRJ | Request a Demo",
    "description": "Contact Logiciel ZRJ Inc or request a demo. Head office: Montréal, Canada. Phone: +1 514-416-9098. Locations in North America, Europe, Morocco and India."
  },
  "hero": {
    "imageAlt": "Modern office interior with glass walls and plants",
    "breadcrumbHome": "Home",
    "eyebrow": "Contact us",
    "title": [
      {
        "text": "Let's talk about"
      },
      {
        "text": "what's next.",
        "accent": true
      }
    ],
    "lead": "Have a challenge, a process that needs improving, or simply want to understand what Logiciel ZRJ can do for your business? Let's start the conversation.",
    "call": "Call +1 514-416-9098"
  },
  "sectionLabel": "Head office and contact form",
  "office": {
    "eyebrow": "Head Office",
    "title": "Logiciel ZRJ Inc",
    "addressLabel": "Address",
    "address": "Montréal, Canada",
    "phoneLabel": "Phone",
    "emailLabel": "Email",
    "regionalLabel": "Regional contacts",
    "regions": [
      "Europe",
      "Morocco"
    ]
  },
  "form": {
    "title": "Send us a message",
    "intro": "Fields marked * are required. To request a demo, choose “Request a demo” as the reason for contact.",
    "fields": {
      "firstName": {
        "label": "First name",
        "requiredMsg": "Please enter your first name."
      },
      "lastName": {
        "label": "Last name",
        "requiredMsg": "Please enter your last name."
      },
      "company": {
        "label": "Company",
        "optional": "(optional)"
      },
      "email": {
        "label": "Email",
        "requiredMsg": "Please enter your email address."
      },
      "phone": {
        "label": "Phone",
        "optional": "(optional)"
      },
      "subject": {
        "label": "Reason for contact",
        "requiredMsg": "Please choose a reason for contact."
      },
      "message": {
        "label": "Message",
        "requiredMsg": "Please enter a message."
      }
    },
    "reasons": [
      {
        "value": "",
        "label": "Select a reason…"
      },
      {
        "value": "demo",
        "label": "Request a demo"
      },
      {
        "value": "compliance-checks",
        "label": "Automated Compliance Checks"
      },
      {
        "value": "workflow-automation",
        "label": "Workflow Automation"
      },
      {
        "value": "custom-integrations",
        "label": "Custom Integrations"
      },
      {
        "value": "projects",
        "label": "Projects"
      },
      {
        "value": "general",
        "label": "General inquiry"
      }
    ],
    "privacy": "We'll only use your details to respond to your inquiry.",
    "submit": "Send Message"
  },
  "locations": {
    "eyebrow": "Global presence",
    "title": "Our locations",
    "lead": "Seven locations across four continents: North America, Europe, Africa (Morocco) and Asia (India), led from our head office in Montréal.",
    "headOfficeBadge": "Head Office",
    "items": [
      {
        "id": "montreal",
        "region": "North America",
        "city": "Montréal",
        "country": "Canada",
        "markerLabel": "Montréal, Canada (head office)"
      },
      {
        "id": "gatineau",
        "region": "North America",
        "city": "Gatineau",
        "country": "Canada",
        "markerLabel": "Gatineau, Canada"
      },
      {
        "id": "rhode-island",
        "region": "North America",
        "city": "Rhode Island",
        "country": "United States",
        "markerLabel": "Rhode Island, United States"
      },
      {
        "id": "orlando",
        "region": "North America",
        "city": "Orlando",
        "country": "United States",
        "markerLabel": "Orlando, United States"
      },
      {
        "id": "marseille",
        "region": "Europe",
        "city": "Marseille",
        "country": "France",
        "markerLabel": "Marseille, France"
      },
      {
        "id": "tangier",
        "region": "Africa",
        "city": "Tangier",
        "country": "Morocco",
        "markerLabel": "Tangier, Morocco"
      },
      {
        "id": "hyderabad",
        "region": "Asia",
        "city": "Hyderabad",
        "country": "India",
        "markerLabel": "Hyderabad, India"
      }
    ]
  }
};

export default contact;
