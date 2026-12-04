import type { DemoData } from '../types';

const demo: DemoData = {
  "ui": {
    "run": "Run AI check",
    "again": "Run again",
    "running": "Checking…",
    "idle": "Ready to check",
    "stages": [
      "Reading the document…",
      "Finding evidence…",
      "Matching requirements…",
      "Building the report…"
    ],
    "done": "Check complete. Findings ready for human review.",
    "status": {
      "met": "Met",
      "partial": "Partial",
      "gap": "Gap"
    },
    "evidence": "Evidence: §{ref}"
  },
  "docs": {
    "autoqms": {
      "file": "Supplier_Quality_Manual.pdf",
      "lines": [
        "4.2 Suppliers are rated monthly on delivery and PPM quality performance.",
        "4.5 Temporary changes to process controls are approved by the quality manager.",
        "5.1 Internal auditors are qualified against customer-specific requirements.",
        "6.3 Customer complaints are analysed with the 8D problem-solving method.",
        "7.1 Records are kept for the life of the part plus one calendar year.",
        "7.4 Gauges are calibrated according to the annual measurement plan."
      ],
      "reqs": [
        {
          "id": "8.4.2.4",
          "title": "Supplier monitoring",
          "status": "met",
          "line": 0,
          "note": ""
        },
        {
          "id": "8.5.6.1.1",
          "title": "Temporary change of process controls",
          "status": "partial",
          "line": 1,
          "note": "Approval found, but no list of approved alternative controls."
        },
        {
          "id": "7.2.3",
          "title": "Internal auditor competency",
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
          "title": "Special characteristics",
          "status": "gap",
          "line": null,
          "note": "No evidence of how special characteristics are identified."
        }
      ]
    },
    "judixo": {
      "file": "Lease_Dispute_Case_File.docx",
      "lines": [
        "1. The tenant signed a 12-month residential lease starting on 1 July 2025.",
        "2. Rent of $1,450 was not paid for October, November and December 2025.",
        "3. The landlord sent the tenant a written notice of default on 5 November 2025.",
        "4. The tenant reports that the heating failed on 20 October; photos are attached.",
        "5. Emails show the landlord was told about the heating failure on 22 October.",
        "6. The landlord asks the court to end the lease and order payment of the rent owed."
      ],
      "reqs": [
        {
          "id": "",
          "title": "Valid lease between the parties",
          "status": "met",
          "line": 0,
          "note": ""
        },
        {
          "id": "",
          "title": "Rent left unpaid",
          "status": "met",
          "line": 1,
          "note": ""
        },
        {
          "id": "",
          "title": "Tenant formally notified of the default",
          "status": "met",
          "line": 2,
          "note": ""
        },
        {
          "id": "",
          "title": "Landlord's duty to keep the dwelling fit to live in",
          "status": "partial",
          "line": 3,
          "note": "Heating failure is documented, but the repair date is missing from the file."
        },
        {
          "id": "",
          "title": "Rent reduction claimed by the tenant",
          "status": "gap",
          "line": null,
          "note": "No formal claim found. Check whether the tenant asked for a rent reduction."
        }
      ]
    },
    "health": {
      "file": "Patient_Safety_Procedure.pdf",
      "lines": [
        "2.1 Two patient identifiers are checked before any treatment or test.",
        "2.4 High-alert medicines are double-checked by two qualified nurses.",
        "3.2 Incidents and near misses are logged within 24 hours.",
        "3.5 Hand hygiene compliance is audited monthly on each ward.",
        "4.1 Staff training records are kept by the HR department.",
        "4.3 Procedures are reviewed every two years by the quality committee."
      ],
      "reqs": [
        {
          "id": "",
          "title": "Patient identification",
          "status": "met",
          "line": 0,
          "note": ""
        },
        {
          "id": "",
          "title": "Medication safety",
          "status": "met",
          "line": 1,
          "note": ""
        },
        {
          "id": "",
          "title": "Incident reporting and learning",
          "status": "partial",
          "line": 2,
          "note": "Incidents are logged, but no evidence that lessons are shared."
        },
        {
          "id": "",
          "title": "Infection prevention",
          "status": "met",
          "line": 3,
          "note": ""
        },
        {
          "id": "",
          "title": "Staff competency",
          "status": "partial",
          "line": 4,
          "note": "Records kept, but no competency assessment found."
        }
      ]
    }
  }
};

export default demo;
