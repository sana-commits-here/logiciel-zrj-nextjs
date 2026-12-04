import type { ContactContent } from '../types';

const contact: ContactContent = {
  "meta": {
    "title": "اتصل بنا | اطلب عرضًا توضيحيًا | Logiciel ZRJ",
    "description": "تواصل مع Logiciel ZRJ Inc أو اطلب عرضًا توضيحيًا. المقر الرئيسي: مونتريال، كندا. الهاتف: +1 514-416-9098. مواقع في أمريكا الشمالية وأوروبا والمغرب والهند."
  },
  "hero": {
    "imageAlt": "مكتب حديث من الداخل بجدران زجاجية ونباتات",
    "breadcrumbHome": "الرئيسية",
    "eyebrow": "اتصل بنا",
    "title": [
      {
        "text": "لنتحدث عن"
      },
      {
        "text": "الخطوة التالية.",
        "accent": true
      }
    ],
    "lead": "هل لديك تحدٍّ، أو عملية تحتاج إلى تحسين، أو تريد ببساطة أن تعرف ما يمكن أن تقدمه Logiciel ZRJ لأعمالك؟ لنبدأ الحوار.",
    "call": "اتصل على +1 514-416-9098"
  },
  "sectionLabel": "المقر الرئيسي ونموذج الاتصال",
  "office": {
    "eyebrow": "المقر الرئيسي",
    "title": "Logiciel ZRJ Inc",
    "addressLabel": "العنوان",
    "address": "مونتريال، كندا",
    "phoneLabel": "الهاتف",
    "emailLabel": "البريد الإلكتروني",
    "regionalLabel": "جهات الاتصال الإقليمية",
    "regions": [
      "أوروبا",
      "المغرب"
    ]
  },
  "form": {
    "title": "أرسل لنا رسالة",
    "intro": "الحقول المميزة بعلامة * إلزامية. لطلب عرض توضيحي، اختر «اطلب عرضًا توضيحيًا» سببًا للتواصل.",
    "fields": {
      "firstName": {
        "label": "الاسم الأول",
        "requiredMsg": "يرجى إدخال اسمك الأول."
      },
      "lastName": {
        "label": "اسم العائلة",
        "requiredMsg": "يرجى إدخال اسم العائلة."
      },
      "company": {
        "label": "الشركة",
        "optional": "(اختياري)"
      },
      "email": {
        "label": "البريد الإلكتروني",
        "requiredMsg": "يرجى إدخال عنوان بريدك الإلكتروني."
      },
      "phone": {
        "label": "الهاتف",
        "optional": "(اختياري)"
      },
      "subject": {
        "label": "سبب التواصل",
        "requiredMsg": "يرجى اختيار سبب التواصل."
      },
      "message": {
        "label": "الرسالة",
        "requiredMsg": "يرجى إدخال رسالة."
      }
    },
    "reasons": [
      {
        "value": "",
        "label": "اختر سببًا…"
      },
      {
        "value": "demo",
        "label": "اطلب عرضًا توضيحيًا"
      },
      {
        "value": "compliance-checks",
        "label": "التحقق الآلي من الامتثال"
      },
      {
        "value": "workflow-automation",
        "label": "أتمتة سير العمل"
      },
      {
        "value": "custom-integrations",
        "label": "التكاملات المخصصة"
      },
      {
        "value": "projects",
        "label": "المشاريع"
      },
      {
        "value": "general",
        "label": "استفسار عام"
      }
    ],
    "privacy": "لن نستخدم بياناتك إلا للرد على استفسارك.",
    "submit": "إرسال الرسالة"
  },
  "locations": {
    "eyebrow": "حضور عالمي",
    "title": "مواقعنا",
    "lead": "سبعة مواقع في أربع قارات: أمريكا الشمالية وأوروبا وأفريقيا (المغرب) وآسيا (الهند)، تُدار من مقرنا الرئيسي في مونتريال.",
    "headOfficeBadge": "المقر الرئيسي",
    "items": [
      {
        "id": "montreal",
        "region": "أمريكا الشمالية",
        "city": "مونتريال",
        "country": "كندا",
        "markerLabel": "مونتريال، كندا (المقر الرئيسي)"
      },
      {
        "id": "gatineau",
        "region": "أمريكا الشمالية",
        "city": "غاتينو",
        "country": "كندا",
        "markerLabel": "غاتينو، كندا"
      },
      {
        "id": "rhode-island",
        "region": "أمريكا الشمالية",
        "city": "رود آيلاند",
        "country": "الولايات المتحدة",
        "markerLabel": "رود آيلاند، الولايات المتحدة"
      },
      {
        "id": "orlando",
        "region": "أمريكا الشمالية",
        "city": "أورلاندو",
        "country": "الولايات المتحدة",
        "markerLabel": "أورلاندو، الولايات المتحدة"
      },
      {
        "id": "marseille",
        "region": "أوروبا",
        "city": "مرسيليا",
        "country": "فرنسا",
        "markerLabel": "مرسيليا، فرنسا"
      },
      {
        "id": "tangier",
        "region": "أفريقيا",
        "city": "طنجة",
        "country": "المغرب",
        "markerLabel": "طنجة، المغرب"
      },
      {
        "id": "hyderabad",
        "region": "آسيا",
        "city": "حيدر آباد",
        "country": "الهند",
        "markerLabel": "حيدر آباد، الهند"
      }
    ]
  }
};

export default contact;
