import type { ContactContent } from '../types';

const contact: ContactContent = {
  "meta": {
    "title": "Contacte a Logiciel ZRJ | Solicitar una demo",
    "description": "Contacte a Logiciel ZRJ Inc o solicite una demo. Sede central: Montréal, Canada. Teléfono: +1 514-416-9098. Ubicaciones en América del Norte, Europa, Marruecos e India."
  },
  "hero": {
    "imageAlt": "Interior de oficina moderna con paredes de cristal y plantas",
    "breadcrumbHome": "Inicio",
    "eyebrow": "Contáctenos",
    "title": [
      {
        "text": "Hablemos de"
      },
      {
        "text": "lo que sigue.",
        "accent": true
      }
    ],
    "lead": "¿Tiene un desafío, un proceso que necesita mejorar o simplemente quiere entender lo que Logiciel ZRJ puede hacer por su empresa? Iniciemos la conversación.",
    "call": "Llamar al +1 514-416-9098"
  },
  "sectionLabel": "Sede central y formulario de contacto",
  "office": {
    "eyebrow": "Sede central",
    "title": "Logiciel ZRJ Inc",
    "addressLabel": "Dirección",
    "address": "Montréal, Canada",
    "phoneLabel": "Teléfono",
    "emailLabel": "Correo electrónico",
    "regionalLabel": "Contactos regionales",
    "regions": [
      "Europa",
      "Marruecos"
    ]
  },
  "form": {
    "title": "Envíenos un mensaje",
    "intro": "Los campos marcados con * son obligatorios. Para solicitar una demo, elija «Solicitar una demo» como motivo de contacto.",
    "fields": {
      "firstName": {
        "label": "Nombre",
        "requiredMsg": "Ingrese su nombre."
      },
      "lastName": {
        "label": "Apellido",
        "requiredMsg": "Ingrese su apellido."
      },
      "company": {
        "label": "Empresa",
        "optional": "(opcional)"
      },
      "email": {
        "label": "Correo electrónico",
        "requiredMsg": "Ingrese su dirección de correo electrónico."
      },
      "phone": {
        "label": "Teléfono",
        "optional": "(opcional)"
      },
      "subject": {
        "label": "Motivo de contacto",
        "requiredMsg": "Elija un motivo de contacto."
      },
      "message": {
        "label": "Mensaje",
        "requiredMsg": "Ingrese un mensaje."
      }
    },
    "reasons": [
      {
        "value": "",
        "label": "Seleccione un motivo…"
      },
      {
        "value": "demo",
        "label": "Solicitar una demo"
      },
      {
        "value": "compliance-checks",
        "label": "Controles de cumplimiento automatizados"
      },
      {
        "value": "workflow-automation",
        "label": "Automatización de flujos de trabajo"
      },
      {
        "value": "custom-integrations",
        "label": "Integraciones personalizadas"
      },
      {
        "value": "projects",
        "label": "Proyectos"
      },
      {
        "value": "general",
        "label": "Consulta general"
      }
    ],
    "privacy": "Solo utilizaremos sus datos para responder a su consulta.",
    "submit": "Enviar mensaje"
  },
  "locations": {
    "eyebrow": "Presencia global",
    "title": "Nuestras ubicaciones",
    "lead": "Siete ubicaciones en cuatro continentes: América del Norte, Europa, África (Marruecos) y Asia (India), dirigidas desde nuestra sede central en Montréal.",
    "headOfficeBadge": "Sede central",
    "items": [
      {
        "id": "montreal",
        "region": "América del Norte",
        "city": "Montréal",
        "country": "Canadá",
        "markerLabel": "Montréal, Canadá (sede central)"
      },
      {
        "id": "gatineau",
        "region": "América del Norte",
        "city": "Gatineau",
        "country": "Canadá",
        "markerLabel": "Gatineau, Canadá"
      },
      {
        "id": "rhode-island",
        "region": "América del Norte",
        "city": "Rhode Island",
        "country": "Estados Unidos",
        "markerLabel": "Rhode Island, Estados Unidos"
      },
      {
        "id": "orlando",
        "region": "América del Norte",
        "city": "Orlando",
        "country": "Estados Unidos",
        "markerLabel": "Orlando, Estados Unidos"
      },
      {
        "id": "marseille",
        "region": "Europa",
        "city": "Marsella",
        "country": "Francia",
        "markerLabel": "Marsella, Francia"
      },
      {
        "id": "tangier",
        "region": "África",
        "city": "Tánger",
        "country": "Marruecos",
        "markerLabel": "Tánger, Marruecos"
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
