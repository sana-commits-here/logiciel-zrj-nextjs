import type { DemoData } from '../types';

const demo: DemoData = {
  "ui": {
    "run": "Lancer l’analyse IA",
    "again": "Relancer",
    "running": "Analyse en cours…",
    "idle": "Prêt pour l’analyse",
    "stages": [
      "Lecture du document…",
      "Recherche des preuves…",
      "Comparaison aux exigences…",
      "Création du rapport…"
    ],
    "done": "Analyse terminée. Constats prêts pour la revue humaine.",
    "status": {
      "met": "Conforme",
      "partial": "Partiel",
      "gap": "Écart"
    },
    "evidence": "Preuve : §{ref}"
  },
  "docs": {
    "autoqms": {
      "file": "Manuel_qualite_fournisseurs.pdf",
      "lines": [
        "4.2 Les fournisseurs sont évalués chaque mois sur la livraison et la qualité (PPM).",
        "4.5 Les modifications temporaires des moyens de maîtrise sont approuvées par le responsable qualité.",
        "5.1 Les auditeurs internes sont qualifiés selon les exigences spécifiques des clients.",
        "6.3 Les réclamations clients sont analysées avec la méthode de résolution de problèmes 8D.",
        "7.1 Les enregistrements sont conservés pendant la durée de vie de la pièce plus un an.",
        "7.4 Les instruments de mesure sont étalonnés selon le plan annuel."
      ],
      "reqs": [
        {
          "id": "8.4.2.4",
          "title": "Surveillance des fournisseurs",
          "status": "met",
          "line": 0,
          "note": ""
        },
        {
          "id": "8.5.6.1.1",
          "title": "Modification temporaire des moyens de maîtrise",
          "status": "partial",
          "line": 1,
          "note": "Approbation trouvée, mais aucune liste des moyens de maîtrise alternatifs approuvés."
        },
        {
          "id": "7.2.3",
          "title": "Compétence des auditeurs internes",
          "status": "met",
          "line": 2,
          "note": ""
        },
        {
          "id": "10.2.3",
          "title": "Résolution de problèmes",
          "status": "met",
          "line": 3,
          "note": ""
        },
        {
          "id": "8.3.3.3",
          "title": "Caractéristiques spéciales",
          "status": "gap",
          "line": null,
          "note": "Aucune preuve de l’identification des caractéristiques spéciales."
        }
      ]
    },
    "judixo": {
      "file": "Dossier_litige_bail.docx",
      "lines": [
        "1. Le locataire a signé un bail résidentiel de 12 mois débutant le 1er juillet 2025.",
        "2. Le loyer de 1 450 $ n’a pas été payé pour octobre, novembre et décembre 2025.",
        "3. Le locateur a transmis au locataire un avis écrit de défaut le 5 novembre 2025.",
        "4. Le locataire signale que le chauffage est tombé en panne le 20 octobre; des photos sont jointes.",
        "5. Des courriels montrent que le locateur a été avisé de la panne de chauffage le 22 octobre.",
        "6. Le locateur demande au tribunal de résilier le bail et d’ordonner le paiement du loyer dû."
      ],
      "reqs": [
        {
          "id": "",
          "title": "Bail valide entre les parties",
          "status": "met",
          "line": 0,
          "note": ""
        },
        {
          "id": "",
          "title": "Loyer impayé",
          "status": "met",
          "line": 1,
          "note": ""
        },
        {
          "id": "",
          "title": "Locataire formellement avisé du défaut",
          "status": "met",
          "line": 2,
          "note": ""
        },
        {
          "id": "",
          "title": "Obligation du locateur de maintenir le logement en bon état d’habitabilité",
          "status": "partial",
          "line": 3,
          "note": "La panne de chauffage est documentée, mais la date de la réparation est absente du dossier."
        },
        {
          "id": "",
          "title": "Diminution de loyer réclamée par le locataire",
          "status": "gap",
          "line": null,
          "note": "Aucune demande formelle trouvée. Vérifier si le locataire a demandé une diminution de loyer."
        }
      ]
    },
    "health": {
      "file": "Procedure_securite_patients.pdf",
      "lines": [
        "2.1 Deux identifiants du patient sont vérifiés avant tout soin ou examen.",
        "2.4 Les médicaments à haut risque sont contrôlés par deux infirmiers qualifiés.",
        "3.2 Les incidents et presque-incidents sont consignés sous 24 heures.",
        "3.5 L’hygiène des mains est auditée chaque mois dans chaque service.",
        "4.1 Les dossiers de formation du personnel sont tenus par les RH.",
        "4.3 Les procédures sont revues tous les deux ans par le comité qualité."
      ],
      "reqs": [
        {
          "id": "",
          "title": "Identification du patient",
          "status": "met",
          "line": 0,
          "note": ""
        },
        {
          "id": "",
          "title": "Sécurité du médicament",
          "status": "met",
          "line": 1,
          "note": ""
        },
        {
          "id": "",
          "title": "Déclaration des incidents et retour d’expérience",
          "status": "partial",
          "line": 2,
          "note": "Les incidents sont consignés, mais aucune preuve de partage des enseignements."
        },
        {
          "id": "",
          "title": "Prévention des infections",
          "status": "met",
          "line": 3,
          "note": ""
        },
        {
          "id": "",
          "title": "Compétences du personnel",
          "status": "partial",
          "line": 4,
          "note": "Dossiers tenus, mais aucune évaluation des compétences trouvée."
        }
      ]
    }
  }
};

export default demo;
