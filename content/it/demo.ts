import type { DemoData } from '../types';

const demo: DemoData = {
  "ui": {
    "run": "Avvia il controllo IA",
    "again": "Riavvia",
    "running": "Controllo in corso…",
    "idle": "Pronto per il controllo",
    "stages": [
      "Lettura del documento…",
      "Ricerca delle evidenze…",
      "Confronto con i requisiti…",
      "Creazione del report…"
    ],
    "done": "Controllo completato. Risultati pronti per la revisione umana.",
    "status": {
      "met": "Conforme",
      "partial": "Parziale",
      "gap": "Lacuna"
    },
    "evidence": "Evidenza: §{ref}"
  },
  "docs": {
    "autoqms": {
      "file": "Manuale_qualita_fornitori.pdf",
      "lines": [
        "4.2 I fornitori sono valutati ogni mese su consegne e qualità (PPM).",
        "4.5 Le modifiche temporanee ai controlli di processo sono approvate dal responsabile qualità.",
        "5.1 Gli auditor interni sono qualificati sui requisiti specifici del cliente.",
        "6.3 I reclami dei clienti sono analizzati con il metodo di problem solving 8D.",
        "7.1 Le registrazioni sono conservate per la vita del componente più un anno.",
        "7.4 Gli strumenti di misura sono tarati secondo il piano annuale."
      ],
      "reqs": [
        {
          "id": "8.4.2.4",
          "title": "Monitoraggio dei fornitori",
          "status": "met",
          "line": 0,
          "note": ""
        },
        {
          "id": "8.5.6.1.1",
          "title": "Modifica temporanea dei controlli di processo",
          "status": "partial",
          "line": 1,
          "note": "Approvazione trovata, ma nessun elenco dei controlli alternativi approvati."
        },
        {
          "id": "7.2.3",
          "title": "Competenza degli auditor interni",
          "status": "met",
          "line": 2,
          "note": ""
        },
        {
          "id": "10.2.3",
          "title": "Problem solving",
          "status": "met",
          "line": 3,
          "note": ""
        },
        {
          "id": "8.3.3.3",
          "title": "Caratteristiche speciali",
          "status": "gap",
          "line": null,
          "note": "Nessuna evidenza di come vengono identificate le caratteristiche speciali."
        }
      ]
    },
    "judixo": {
      "file": "Fascicolo_controversia_locazione.docx",
      "lines": [
        "1. Il conduttore ha firmato un contratto di locazione abitativa di 12 mesi con decorrenza dal 1° luglio 2025.",
        "2. Il canone di 1.450 $ non è stato pagato per ottobre, novembre e dicembre 2025.",
        "3. Il locatore ha inviato al conduttore una diffida scritta per inadempimento il 5 novembre 2025.",
        "4. Il conduttore riferisce che il riscaldamento si è guastato il 20 ottobre; sono allegate fotografie.",
        "5. Dalle email risulta che il locatore è stato informato del guasto il 22 ottobre.",
        "6. Il locatore chiede al tribunale di risolvere il contratto e di condannare al pagamento dei canoni dovuti."
      ],
      "reqs": [
        {
          "id": "",
          "title": "Contratto di locazione valido tra le parti",
          "status": "met",
          "line": 0,
          "note": ""
        },
        {
          "id": "",
          "title": "Canoni non pagati",
          "status": "met",
          "line": 1,
          "note": ""
        },
        {
          "id": "",
          "title": "Messa in mora formale del conduttore",
          "status": "met",
          "line": 2,
          "note": ""
        },
        {
          "id": "",
          "title": "Obbligo del locatore di mantenere l’immobile abitabile",
          "status": "partial",
          "line": 3,
          "note": "Il guasto al riscaldamento è documentato, ma nel fascicolo manca la data della riparazione."
        },
        {
          "id": "",
          "title": "Riduzione del canone richiesta dal conduttore",
          "status": "gap",
          "line": null,
          "note": "Nessuna richiesta formale trovata. Verificare se il conduttore ha chiesto una riduzione del canone."
        }
      ]
    },
    "health": {
      "file": "Procedura_sicurezza_paziente.pdf",
      "lines": [
        "2.1 Due identificativi del paziente sono verificati prima di ogni trattamento o esame.",
        "2.4 I farmaci ad alto rischio sono ricontrollati da due infermieri qualificati.",
        "3.2 Incidenti e quasi incidenti sono registrati entro 24 ore.",
        "3.5 L’igiene delle mani viene verificata ogni mese in ogni reparto.",
        "4.1 I registri della formazione del personale sono tenuti dalle risorse umane.",
        "4.3 Le procedure sono riesaminate ogni due anni dal comitato qualità."
      ],
      "reqs": [
        {
          "id": "",
          "title": "Identificazione del paziente",
          "status": "met",
          "line": 0,
          "note": ""
        },
        {
          "id": "",
          "title": "Sicurezza dei farmaci",
          "status": "met",
          "line": 1,
          "note": ""
        },
        {
          "id": "",
          "title": "Segnalazione degli incidenti e apprendimento",
          "status": "partial",
          "line": 2,
          "note": "Gli incidenti sono registrati, ma senza evidenza di condivisione delle lezioni apprese."
        },
        {
          "id": "",
          "title": "Prevenzione delle infezioni",
          "status": "met",
          "line": 3,
          "note": ""
        },
        {
          "id": "",
          "title": "Competenza del personale",
          "status": "partial",
          "line": 4,
          "note": "Registri presenti, ma nessuna valutazione delle competenze."
        }
      ]
    }
  }
};

export default demo;
