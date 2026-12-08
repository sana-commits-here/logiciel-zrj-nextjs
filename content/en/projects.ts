import type { ProjectsContent } from '../types';

const projects: ProjectsContent = {
  "meta": {
    "title": "Projects | Logiciel ZRJ",
    "description": "Autoxia, Judixia, Santixia and Conduxia: AI solutions by Logiciel ZRJ Inc for automotive quality (IATF 16949), law, healthcare and insurance, and human resources."
  },
  "hero": {
    "imageAlt": "White curved concrete building seen from below",
    "breadcrumbHome": "Home",
    "eyebrow": "Project portfolio",
    "title": [
      {
        "text": "Our projects"
      }
    ],
    "lead": "Explore our AI solutions. Each one is a separate product, built for its own field: automotive quality, law, healthcare and insurance, and human resources.",
    "indexLabel": "Projects on this page"
  },
  "railLabel": "Project progress",
  "items": [
    {
      "id": "autoxia",
      "category": "Automotive quality",
      "status": "Windows installer generated · Validation in progress",
      "name": "AUTOXIA",
      "subtitle": "AI-Assisted Quality Management System",
      "lede": "An intelligent desktop application for quality management and compliance assessment against IATF 16949 requirements.",
      "paragraphs": [
        "Autoxia is an intelligent desktop application designed to simplify and automate quality management and compliance assessment based on IATF 16949 automotive quality management requirements.",
        "It combines Artificial Intelligence, Natural Language Processing (NLP), and Retrieval-Augmented Generation (RAG) to analyze quality management documents, identify relevant evidence, and assess compliance against defined quality requirements."
      ],
      "objectiveLabel": "Objective",
      "objective": "Reduce manual effort in quality management assessments, improve evidence identification, and help organizations evaluate their quality management system more efficiently.",
      "featuresLabel": "Main features",
      "features": [
        {
          "title": "AI-powered document analysis",
          "text": "Analyzes uploaded quality management documents."
        },
        {
          "title": "Compliance assessment",
          "text": "Evaluates evidence against IATF 16949 requirements."
        },
        {
          "title": "Semantic search",
          "text": "Finds relevant information using AI-based similarity matching."
        },
        {
          "title": "Evidence identification",
          "text": "Matches document content with applicable quality requirements."
        },
        {
          "title": "Automated reporting",
          "text": "Helps present assessment findings and potential compliance gaps."
        },
        {
          "title": "Desktop application",
          "text": "Designed for Windows deployment."
        }
      ],
      "imageAlt": "Front of a blue Dacia car with the Dacia logo on its grille"
    },
    {
      "id": "judixia",
      "category": "Legal intelligence",
      "name": "JUDIXIA",
      "subtitle": "AI Legal Assistant for Judges, Lawyers and Paralegals",
      "lede": "An AI legal platform that matches the facts of a case to the applicable law and case law, then gives advice and a reasoned proposed judgment.",
      "paragraphs": [
        "Judixia is an AI-powered legal solution that works as an assistant to judges, lawyers and paralegals. It analyzes case files, identifies the laws and regulations that apply, finds similar past cases, and produces legal advice and a reasoned proposed judgment.",
        "It uses Artificial Intelligence, Natural Language Processing (NLP), and Retrieval-Augmented Generation (RAG) to read legal documents, extract the key facts and issues, and link every conclusion to the legal provisions and precedents that support it."
      ],
      "objectiveLabel": "Objective",
      "objective": "Save legal professionals time on research and drafting, make legal reasoning more consistent and traceable, and help judges, lawyers and paralegals reach well-founded decisions faster.",
      "featuresLabel": "Main features",
      "features": [
        {
          "title": "Case file analysis",
          "text": "Reads pleadings, contracts, evidence and other case documents in PDF, DOCX and TXT."
        },
        {
          "title": "Law matching",
          "text": "Identifies the laws, regulations and articles that apply to the facts of the case."
        },
        {
          "title": "Case-law search",
          "text": "Finds similar past cases and decisions using AI semantic search."
        },
        {
          "title": "Legal advice",
          "text": "Sets out the legal issues, the arguments on each side and the likely outcome."
        },
        {
          "title": "Proposed judgment",
          "text": "Drafts a reasoned decision that cites the supporting law and precedents."
        },
        {
          "title": "Human review",
          "text": "The judge, lawyer or paralegal reviews, edits and validates every result."
        }
      ],
      "imageAlt": "Long aisle between wooden library shelves full of books"
    },
    {
      "id": "santixia",
      "category": "Healthcare & insurance",
      "name": "SANTIXIA",
      "subtitle": "AI Healthcare Certification and Patient File Decision System",
      "lede": "An AI-assisted platform for healthcare certification and for decisions on patient files and insurance claims.",
      "paragraphs": [
        "Santixia is an AI-powered platform for the healthcare and insurance sectors. It helps evaluate healthcare policies, procedures and records against the applicable certification and quality requirements, and supports decision-making on patient files.",
        "The system uses Artificial Intelligence, Natural Language Processing (NLP), and Retrieval-Augmented Generation (RAG) to analyze patient files and healthcare documents, identify the relevant evidence, and propose explained decisions, for example on insurance coverage and claims, for review by qualified professionals."
      ],
      "objectiveLabel": "Objective",
      "objective": "Help hospitals, clinics and insurers prepare for healthcare certification, make faster and more consistent decisions on patient files and insurance claims, and reduce manual review work.",
      "features": [],
      "imageAlt": "Doctor consulting a patient in a bright clinic office"
    },
    {
      "id": "conduxia",
      "category": "Human resources",
      "name": "CONDUXIA",
      "subtitle": "AI Resume Screening for HR Teams",
      "lede": "An AI-assisted HR platform that reads candidates’ resumes and compares them with the description of the job.",
      "paragraphs": [
        "Conduxia is an AI-powered solution for human resources teams. You give it the description of the job and the candidates’ resumes, and it analyzes each resume against the requirements of the role."
      ],
      "objectiveLabel": "Objective",
      "objective": "Save HR teams time on screening applications and help them focus on the candidates who best fit the role.",
      "featuresLabel": "Main features",
      "features": [
        {
          "title": "Resume intake",
          "text": "Takes in candidates’ resumes."
        },
        {
          "title": "Job description",
          "text": "Used as the reference for reviewing every application."
        },
        {
          "title": "Candidate matching",
          "text": "Compares each resume with the requirements of the role."
        },
        {
          "title": "Human review",
          "text": "The HR team reviews the results and makes every decision."
        }
      ],
      "imageAlt": "Person reading a printed resume at a desk"
    }
  ],
  "cta": {
    "eyebrow": "Your project next",
    "title": "Have a quality or compliance process that needs a smarter approach?"
  }
};

export default projects;
