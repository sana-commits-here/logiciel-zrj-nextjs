import type { DemoData } from '../types';

const demo: DemoData = {
  "ui": {
    "run": "Iniciar verificación IA",
    "again": "Repetir",
    "running": "Verificando…",
    "idle": "Listo para verificar",
    "stages": [
      "Leyendo el documento…",
      "Buscando evidencias…",
      "Comparando con los requisitos…",
      "Generando el informe…"
    ],
    "done": "Verificación completada. Hallazgos listos para revisión humana.",
    "status": {
      "met": "Cumple",
      "partial": "Parcial",
      "gap": "Brecha"
    },
    "evidence": "Evidencia: §{ref}"
  },
  "docs": {
    "autoqms": {
      "file": "Manual_calidad_proveedores.pdf",
      "lines": [
        "4.2 Los proveedores se evalúan cada mes según entregas y calidad (PPM).",
        "4.5 Los cambios temporales en los controles del proceso los aprueba el responsable de calidad.",
        "5.1 Los auditores internos están calificados según los requisitos específicos del cliente.",
        "6.3 Las reclamaciones de clientes se analizan con el método de resolución de problemas 8D.",
        "7.1 Los registros se conservan durante la vida de la pieza más un año.",
        "7.4 Los instrumentos de medición se calibran según el plan anual."
      ],
      "reqs": [
        {
          "id": "8.4.2.4",
          "title": "Seguimiento de proveedores",
          "status": "met",
          "line": 0,
          "note": ""
        },
        {
          "id": "8.5.6.1.1",
          "title": "Cambio temporal de los controles del proceso",
          "status": "partial",
          "line": 1,
          "note": "Aprobación encontrada, pero sin lista de controles alternativos aprobados."
        },
        {
          "id": "7.2.3",
          "title": "Competencia de los auditores internos",
          "status": "met",
          "line": 2,
          "note": ""
        },
        {
          "id": "10.2.3",
          "title": "Resolución de problemas",
          "status": "met",
          "line": 3,
          "note": ""
        },
        {
          "id": "8.3.3.3",
          "title": "Características especiales",
          "status": "gap",
          "line": null,
          "note": "Sin evidencia de cómo se identifican las características especiales."
        }
      ]
    },
    "judixo": {
      "file": "Expediente_litigio_arrendamiento.docx",
      "lines": [
        "1. El inquilino firmó un contrato de arrendamiento de vivienda de 12 meses a partir del 1 de julio de 2025.",
        "2. No se pagó el alquiler de 1450 $ correspondiente a octubre, noviembre y diciembre de 2025.",
        "3. El arrendador envió al inquilino un requerimiento de pago por escrito el 5 de noviembre de 2025.",
        "4. El inquilino afirma que la calefacción se averió el 20 de octubre; se adjuntan fotografías.",
        "5. Los correos electrónicos muestran que se informó al arrendador de la avería el 22 de octubre.",
        "6. El arrendador solicita al tribunal la resolución del contrato y el pago de las rentas adeudadas."
      ],
      "reqs": [
        {
          "id": "",
          "title": "Contrato de arrendamiento válido entre las partes",
          "status": "met",
          "line": 0,
          "note": ""
        },
        {
          "id": "",
          "title": "Impago del alquiler",
          "status": "met",
          "line": 1,
          "note": ""
        },
        {
          "id": "",
          "title": "Notificación formal del impago al inquilino",
          "status": "met",
          "line": 2,
          "note": ""
        },
        {
          "id": "",
          "title": "Obligación del arrendador de mantener la vivienda habitable",
          "status": "partial",
          "line": 3,
          "note": "La avería de la calefacción está documentada, pero falta la fecha de reparación en el expediente."
        },
        {
          "id": "",
          "title": "Reducción del alquiler reclamada por el inquilino",
          "status": "gap",
          "line": null,
          "note": "No consta ninguna reclamación formal. Compruebe si el inquilino solicitó una reducción del alquiler."
        }
      ]
    },
    "health": {
      "file": "Procedimiento_seguridad_paciente.pdf",
      "lines": [
        "2.1 Se verifican dos identificadores del paciente antes de cualquier tratamiento o prueba.",
        "2.4 Los medicamentos de alto riesgo los verifican dos enfermeros cualificados.",
        "3.2 Los incidentes y cuasi incidentes se registran en 24 horas.",
        "3.5 La higiene de manos se audita cada mes en cada unidad.",
        "4.1 Recursos Humanos lleva los registros de formación del personal.",
        "4.3 El comité de calidad revisa los procedimientos cada dos años."
      ],
      "reqs": [
        {
          "id": "",
          "title": "Identificación del paciente",
          "status": "met",
          "line": 0,
          "note": ""
        },
        {
          "id": "",
          "title": "Seguridad de los medicamentos",
          "status": "met",
          "line": 1,
          "note": ""
        },
        {
          "id": "",
          "title": "Notificación de incidentes y aprendizaje",
          "status": "partial",
          "line": 2,
          "note": "Los incidentes se registran, pero sin evidencia de que se compartan las lecciones."
        },
        {
          "id": "",
          "title": "Prevención de infecciones",
          "status": "met",
          "line": 3,
          "note": ""
        },
        {
          "id": "",
          "title": "Competencia del personal",
          "status": "partial",
          "line": 4,
          "note": "Hay registros, pero no se encontró evaluación de competencias."
        }
      ]
    }
  }
};

export default demo;
