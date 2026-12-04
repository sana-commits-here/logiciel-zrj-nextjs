import type { ContactContent } from '../types';

const contact: ContactContent = {
  "meta": {
    "title": "Contatta Logiciel ZRJ | Richiedi una demo",
    "description": "Contattate Logiciel ZRJ Inc o richiedete una demo. Sede centrale: Montréal, Canada. Telefono: +1 514-416-9098. Sedi in Nord America, Europa, Marocco e India."
  },
  "hero": {
    "imageAlt": "Corridoio di un ufficio moderno tra sale con pareti in vetro",
    "breadcrumbHome": "Home",
    "eyebrow": "Contattaci",
    "title": [
      {
        "text": "Parliamo dei"
      },
      {
        "text": "prossimi passi.",
        "accent": true
      }
    ],
    "lead": "Avete una sfida da affrontare, un processo da migliorare o volete semplicemente capire cosa può fare Logiciel ZRJ per la vostra azienda? Iniziamo a parlarne.",
    "call": "Chiama il +1 514-416-9098"
  },
  "sectionLabel": "Sede centrale e modulo di contatto",
  "office": {
    "eyebrow": "Sede centrale",
    "title": "Logiciel ZRJ Inc",
    "addressLabel": "Indirizzo",
    "address": "Montréal, Canada",
    "phoneLabel": "Telefono",
    "emailLabel": "E-mail",
    "regionalLabel": "Contatti regionali",
    "regions": [
      "Europa",
      "Marocco"
    ]
  },
  "form": {
    "title": "Inviaci un messaggio",
    "intro": "I campi contrassegnati da * sono obbligatori. Per richiedere una demo, scegliete «Richiedi una demo» come motivo del contatto.",
    "fields": {
      "firstName": {
        "label": "Nome",
        "requiredMsg": "Inserisci il tuo nome."
      },
      "lastName": {
        "label": "Cognome",
        "requiredMsg": "Inserisci il tuo cognome."
      },
      "company": {
        "label": "Azienda",
        "optional": "(facoltativo)"
      },
      "email": {
        "label": "E-mail",
        "requiredMsg": "Inserisci il tuo indirizzo e-mail."
      },
      "phone": {
        "label": "Telefono",
        "optional": "(facoltativo)"
      },
      "subject": {
        "label": "Motivo del contatto",
        "requiredMsg": "Scegli un motivo del contatto."
      },
      "message": {
        "label": "Messaggio",
        "requiredMsg": "Inserisci un messaggio."
      }
    },
    "reasons": [
      {
        "value": "",
        "label": "Seleziona un motivo…"
      },
      {
        "value": "demo",
        "label": "Richiedi una demo"
      },
      {
        "value": "compliance-checks",
        "label": "Controlli di conformità automatizzati"
      },
      {
        "value": "workflow-automation",
        "label": "Automazione dei flussi di lavoro"
      },
      {
        "value": "custom-integrations",
        "label": "Integrazioni personalizzate"
      },
      {
        "value": "projects",
        "label": "Progetti"
      },
      {
        "value": "general",
        "label": "Richiesta generale"
      }
    ],
    "privacy": "Utilizzeremo i vostri dati solo per rispondere alla vostra richiesta.",
    "submit": "Invia messaggio"
  },
  "locations": {
    "eyebrow": "Presenza globale",
    "title": "Le nostre sedi",
    "lead": "Sette sedi in quattro continenti: Nord America, Europa, Africa (Marocco) e Asia (India), coordinate dalla nostra sede centrale di Montréal.",
    "headOfficeBadge": "Sede centrale",
    "items": [
      {
        "id": "montreal",
        "region": "Nord America",
        "city": "Montréal",
        "country": "Canada",
        "markerLabel": "Montréal, Canada (sede centrale)"
      },
      {
        "id": "gatineau",
        "region": "Nord America",
        "city": "Gatineau",
        "country": "Canada",
        "markerLabel": "Gatineau, Canada"
      },
      {
        "id": "rhode-island",
        "region": "Nord America",
        "city": "Rhode Island",
        "country": "Stati Uniti",
        "markerLabel": "Rhode Island, Stati Uniti"
      },
      {
        "id": "orlando",
        "region": "Nord America",
        "city": "Orlando",
        "country": "Stati Uniti",
        "markerLabel": "Orlando, Stati Uniti"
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
        "city": "Tangeri",
        "country": "Marocco",
        "markerLabel": "Tangeri, Marocco"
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
