import type { ContactContent } from '../types';

const contact: ContactContent = {
  "meta": {
    "title": "Nous joindre | Demander une démo | Logiciel ZRJ",
    "description": "Communiquez avec Logiciel ZRJ Inc ou demandez une démo. Siège social : Montréal, Canada. Téléphone : +1 514-416-9098. Emplacements en Amérique du Nord, en Europe, au Maroc et en Inde."
  },
  "hero": {
    "imageAlt": "Intérieur de bureau moderne avec parois vitrées et plantes",
    "breadcrumbHome": "Accueil",
    "eyebrow": "Nous joindre",
    "title": [
      {
        "text": "Parlons de la"
      },
      {
        "text": "suite des choses.",
        "accent": true
      }
    ],
    "lead": "Vous avez un défi, un processus à améliorer, ou vous voulez simplement comprendre ce que Logiciel ZRJ peut faire pour votre entreprise? Amorçons la conversation.",
    "call": "Appeler le +1 514-416-9098"
  },
  "sectionLabel": "Siège social et formulaire de contact",
  "office": {
    "eyebrow": "Siège social",
    "title": "Logiciel ZRJ Inc",
    "addressLabel": "Adresse",
    "address": "Montréal, Canada",
    "phoneLabel": "Téléphone",
    "emailLabel": "Courriel",
    "regionalLabel": "Contacts régionaux",
    "regions": [
      "Europe",
      "Maroc"
    ]
  },
  "form": {
    "title": "Écrivez-nous",
    "intro": "Les champs marqués d’un * sont obligatoires. Pour demander une démo, choisissez « Demander une démo » comme motif.",
    "fields": {
      "firstName": {
        "label": "Prénom",
        "requiredMsg": "Veuillez entrer votre prénom."
      },
      "lastName": {
        "label": "Nom",
        "requiredMsg": "Veuillez entrer votre nom."
      },
      "company": {
        "label": "Entreprise",
        "optional": "(facultatif)"
      },
      "email": {
        "label": "Courriel",
        "requiredMsg": "Veuillez entrer votre adresse courriel."
      },
      "phone": {
        "label": "Téléphone",
        "optional": "(facultatif)"
      },
      "subject": {
        "label": "Motif de la demande",
        "requiredMsg": "Veuillez choisir un motif."
      },
      "message": {
        "label": "Message",
        "requiredMsg": "Veuillez entrer un message."
      }
    },
    "reasons": [
      {
        "value": "",
        "label": "Choisir un motif…"
      },
      {
        "value": "demo",
        "label": "Demander une démo"
      },
      {
        "value": "compliance-checks",
        "label": "Contrôles de conformité automatisés"
      },
      {
        "value": "workflow-automation",
        "label": "Automatisation des flux de travail"
      },
      {
        "value": "custom-integrations",
        "label": "Intégrations personnalisées"
      },
      {
        "value": "projects",
        "label": "Projets"
      },
      {
        "value": "general",
        "label": "Demande générale"
      }
    ],
    "privacy": "Nous utiliserons vos coordonnées uniquement pour répondre à votre demande.",
    "submit": "Envoyer le message"
  },
  "locations": {
    "eyebrow": "Présence mondiale",
    "title": "Nos emplacements",
    "lead": "Sept emplacements sur quatre continents : Amérique du Nord, Europe, Afrique (Maroc) et Asie (Inde), dirigés depuis notre siège social à Montréal.",
    "headOfficeBadge": "Siège social",
    "items": [
      {
        "id": "montreal",
        "region": "Amérique du Nord",
        "city": "Montréal",
        "country": "Canada",
        "markerLabel": "Montréal, Canada (siège social)"
      },
      {
        "id": "gatineau",
        "region": "Amérique du Nord",
        "city": "Gatineau",
        "country": "Canada",
        "markerLabel": "Gatineau, Canada"
      },
      {
        "id": "rhode-island",
        "region": "Amérique du Nord",
        "city": "Rhode Island",
        "country": "États-Unis",
        "markerLabel": "Rhode Island, États-Unis"
      },
      {
        "id": "orlando",
        "region": "Amérique du Nord",
        "city": "Orlando",
        "country": "États-Unis",
        "markerLabel": "Orlando, États-Unis"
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
        "region": "Afrique",
        "city": "Tanger",
        "country": "Maroc",
        "markerLabel": "Tanger, Maroc"
      },
      {
        "id": "hyderabad",
        "region": "Asie",
        "city": "Hyderabad",
        "country": "Inde",
        "markerLabel": "Hyderabad, Inde"
      }
    ]
  }
};

export default contact;
