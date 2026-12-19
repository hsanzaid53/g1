"use strict";

/* حدّث محتوى الموقع من هذا الملف فقط. لا تضع روابط غير منشورة. */
window.G1HubData = {
  site: {
    groupName: "المجموعة الأولى",
    tagline: "منصة طلبة التمريض",
    ownerName: "حسن زيد حياوي",
    ownerRole: "مهندس برمجيات وطالب تمريض",
    social: {
      instagram: "fla7m0",
      telegram: "fla7m"
    }
  },
  schedule: {
    name: "الجدول الأسبوعي",
    title: "الجدول الأسبوعي",
    description: "مواعيد محاضرات المجموعة وأوقاتها خلال الأسبوع.",
    icon: "schedule",
    color: "#547f9e",
    image: "files/Weekly-Schedule/Weekly-Class-Schedule.jpg"
  },
  subjects: [
    {
      id: "anatomy",
      name: "التشريح",
      description: "بنية جسم الإنسان وأجهزته",
      icon: "anatomy",
      color: "#4b8d83",
      lectures: [],
      resource: {
        title: "تحميل ملف التشريح نظري وعملي",
        description: "الملف الكامل لمادة التشريح، ويشمل النظري والعملي.",
        url: "files/Anatomy/Anatomy-Theory-and-Practical.pdf",
        downloadName: "Anatomy-Theory-and-Practical.pdf",
        translatedUrl: "files-translated/Anatomy/Anatomy-Theory-and-Practical.pdf",
        translatedDownloadName: "Anatomy-Theory-and-Practical-Arabic.pdf",
        tutorId: "anatomy"
      }
    },
    {
      id: "medical-surgical-nursing",
      name: "التمريض الباطني الجراحي",
      description: "مبادئ رعاية المريض الباطني والجراحي",
      icon: "care",
      color: "#397e84",
      lectures: [],
      sections: [
        {
          id: "medical-surgical-practical",
          name: "التمريض الباطني الجراحي عملي",
          description: "المحاضرات العملية للمادة",
          icon: "nursingPractical",
          color: "#43856f",
          lectures: [
            {
              number: 1,
              title: "المحاضرة الأولى",
              type: "PDF",
              url: "files/Medical-Surgical-Nursing/Medical-Surgical-Practical-Lecture-1-Hospital-Orientation.pdf",
              downloadName: "Medical-Surgical-Practical-Lecture-1-Hospital-Orientation.pdf",
              translatedUrl: "files-translated/Medical-Surgical-Nursing/Medical-Surgical-Practical-Lecture-1-Hospital-Orientation.pdf",
              translatedDownloadName: "Medical-Surgical-Practical-Lecture-1-Hospital-Orientation-Arabic.pdf",
              tutorId: "medical-surgical-practical-1"
            },
            {
              number: 2,
              title: "المحاضرة الثانية - The Nursing Process",
              type: "PDF",
              url: "files/Medical-Surgical-Nursing/Medical-Surgical-Practical-Lecture-2-The-Nursing-Process.pdf",
              downloadName: "Medical-Surgical-Practical-Lecture-2-The-Nursing-Process.pdf",
              translatedUrl: "files-translated/Medical-Surgical-Nursing/Medical-Surgical-Practical-Lecture-2-The-Nursing-Process.pdf",
              translatedDownloadName: "Medical-Surgical-Practical-Lecture-2-The-Nursing-Process-Arabic.pdf",
              tutorId: "medical-surgical-practical-2"
            },
            {
              number: 3,
              title: "المحاضرة الثالثة - Glasgow Coma Scale and Oxygen Therapy",
              type: "PDF",
              url: "files/Medical-Surgical-Nursing/Medical-Surgical-Practical-Lecture-3-Glasgow-Coma-Scale-and-Oxygen-Therapy.pdf",
              downloadName: "Medical-Surgical-Practical-Lecture-3-Glasgow-Coma-Scale-and-Oxygen-Therapy.pdf",
              translatedUrl: "files-translated/Medical-Surgical-Nursing/Medical-Surgical-Practical-Lecture-3-Glasgow-Coma-Scale-and-Oxygen-Therapy.pdf",
              translatedDownloadName: "Medical-Surgical-Practical-Lecture-3-Glasgow-Coma-Scale-and-Oxygen-Therapy-Arabic.pdf",
              tutorId: "medical-surgical-practical-3"
            }
          ]
        },
        {
          id: "medical-surgical-theory",
          name: "التمريض الباطني الجراحي نظري",
          description: "المحاضرات النظرية للمادة",
          icon: "care",
          color: "#397e84",
          lectures: [
            {
              number: 1,
              title: "المحاضرة الأولى",
              type: "PDF",
              url: "files/Medical-Surgical-Nursing/Medical-Surgical-Theory-Lecture-1-Concept-of-Health.pdf",
              downloadName: "Medical-Surgical-Theory-Lecture-1-Concept-of-Health.pdf",
              translatedUrl: "files-translated/Medical-Surgical-Nursing/Medical-Surgical-Theory-Lecture-1-Concept-of-Health.pdf",
              translatedDownloadName: "Medical-Surgical-Theory-Lecture-1-Concept-of-Health-Arabic.pdf",
              tutorId: "medical-surgical-theory-1"
            },
            {
              number: 2,
              title: "المحاضرة الثانية - Arteriosclerosis and Atherosclerosis",
              type: "PDF",
              url: "files/Medical-Surgical-Nursing/Medical-Surgical-Theory-Lecture-2-Arteriosclerosis-and-Atherosclerosis.pdf",
              downloadName: "Medical-Surgical-Theory-Lecture-2-Arteriosclerosis-and-Atherosclerosis.pdf",
              translatedUrl: "files-translated/Medical-Surgical-Nursing/Medical-Surgical-Theory-Lecture-2-Arteriosclerosis-and-Atherosclerosis.pdf",
              translatedDownloadName: "Medical-Surgical-Theory-Lecture-2-Arteriosclerosis-and-Atherosclerosis-Arabic.pdf",
              tutorId: "medical-surgical-theory-2"
            },
            {
              number: 3,
              title: "المحاضرة الثالثة - احتشاء عضلة القلب (Myocardial Infarction)",
              type: "PDF",
              url: "files/Medical-Surgical-Nursing/Medical-Surgical-Theory-Lecture-3-Myocardial-Infarction.pdf",
              downloadName: "Medical-Surgical-Theory-Lecture-3-Myocardial-Infarction.pdf",
              translatedUrl: "files-translated/Medical-Surgical-Nursing/Medical-Surgical-Theory-Lecture-3-Myocardial-Infarction.pdf",
              translatedDownloadName: "Medical-Surgical-Theory-Lecture-3-Myocardial-Infarction-Arabic.pdf",
              tutorId: "medical-surgical-theory-3"
            }
          ]
        }
      ]
    },
    {
      id: "medical-terminology",
      name: "المصطلحات الطبية",
      description: "مفردات العلوم الصحية ومصطلحاتها",
      icon: "terminology",
      color: "#697fa7",
      lectures: [
        {
          number: 1,
          title: "المحاضرتان الأولى والثانية",
          type: "PDF",
          url: "files/Medical-Terminology/Medical-Terminology-Lectures-1-and-2.pdf",
          downloadName: "Medical-Terminology-Lectures-1-and-2.pdf",
          translatedUrl: "files-translated/Medical-Terminology/Medical-Terminology-Lectures-1-and-2.pdf",
          translatedDownloadName: "Medical-Terminology-Lectures-1-and-2-Arabic.pdf",
          tutorId: "medical-terminology-lecture-1"
        },
        {
          number: 3,
          title: "المحاضرة الثالثة — أجهزة الجسم",
          type: "PDF",
          url: "files/Medical-Terminology/Medical-Terminology-Lecture-3-Organ-Systems-of-the-Body.pdf",
          downloadName: "Medical-Terminology-Lecture-3-Organ-Systems-of-the-Body.pdf",
          translatedUrl: "files-translated/Medical-Terminology/Medical-Terminology-Lecture-3-Organ-Systems-of-the-Body.pdf",
          translatedDownloadName: "Medical-Terminology-Lecture-3-Organ-Systems-of-the-Body-Arabic.pdf",
          tutorId: "medical-terminology-lecture-3"
        },
        {
          number: 4,
          title: "المحاضرة الرابعة — الجهاز الهضمي (Digestive System)",
          type: "PDF",
          url: "files/Medical-Terminology/Medical-Terminology-Lecture-4-Digestive-System.pdf",
          downloadName: "Medical-Terminology-Lecture-4-Digestive-System.pdf",
          translatedUrl: "files-translated/Medical-Terminology/Medical-Terminology-Lecture-4-Digestive-System-Arabic.pdf",
          translatedDownloadName: "Medical-Terminology-Lecture-4-Digestive-System-Arabic.pdf",
          tutorId: "medical-terminology-lecture-4",
          isNew: true
        }
      ]
    },
    {
      id: "microbiology",
      name: "الأحياء المجهرية",
      description: "الكائنات الدقيقة وعلاقتها بالصحة",
      icon: "microbiology",
      color: "#638e67",
      lectures: [],
      sections: [
        {
          id: "microbiology-practical",
          name: "الأحياء المجهرية عملي",
          description: "الملف الكامل لمادة العملي",
          icon: "microbiologyPractical",
          color: "#638e67",
          resource: {
            title: "ملف الأحياء المجهرية العملي كامل",
            description: "مادة العملي كاملة في ملف PDF واحد.",
            url: "files/Microbiology/Microbiology-Practical-Complete.pdf",
            downloadName: "Microbiology-Practical-Complete.pdf",
            tutorId: "microbiology-practical",
            translatedUrl: "files-translated/Microbiology/Microbiology-Practical-Complete.pdf",
            translatedDownloadName: "Microbiology-Practical-Complete-Arabic.pdf"
          }
        },
        {
          id: "microbiology-theory",
          name: "الأحياء المجهرية نظري",
          description: "المحاضرات النظرية للمادة",
          icon: "microbiology",
          color: "#4c7d95",
          lectures: [
            {
              number: 1,
              title: "المحاضرة الأولى - Biosafety, Microbiology & Molecular Biology",
              type: "PDF",
              url: "files/Microbiology/Microbiology-Theory-Lecture-1.pdf",
              downloadName: "Microbiology-Theory-Lecture-1.pdf",
              tutorId: "microbiology-theory-1",
              translatedUrl: "files-translated/Microbiology/Microbiology-Theory-Lecture-1.pdf",
              translatedDownloadName: "Microbiology-Theory-Lecture-1-Arabic.pdf"
            },
            {
              number: 2,
              title: "المحاضرة الثانية - Classification of Microorganisms & Viral Diseases",
              type: "PDF",
              url: "files/Microbiology/Microbiology-Theory-Lecture-2-Classification-of-Microorganisms-and-Viral-Diseases.pdf",
              downloadName: "Microbiology-Theory-Lecture-2-Classification-of-Microorganisms-and-Viral-Diseases.pdf",
              tutorId: "microbiology-theory-2",
              translatedUrl: "files-translated/Microbiology/Microbiology-Theory-Lecture-2-Classification-of-Microorganisms-and-Viral-Diseases.pdf",
              translatedDownloadName: "Microbiology-Theory-Lecture-2-Classification-of-Microorganisms-and-Viral-Diseases-Arabic.pdf"
            },
            {
              number: 3,
              title: "المحاضرة الثالثة - Introduction to Bacteriology",
              type: "PDF",
              url: "files/Microbiology/Microbiology-Theory-Lecture-3-Introduction-to-Bacteriology-and-Structure-of-Bacteria.pdf",
              downloadName: "Microbiology-Theory-Lecture-3-Introduction-to-Bacteriology-and-Structure-of-Bacteria.pdf",
              tutorId: "microbiology-theory-3",
              translatedUrl: "files-translated/Microbiology/Microbiology-Theory-Lecture-3-Introduction-to-Bacteriology-and-Structure-of-Bacteria.pdf",
              translatedDownloadName: "Microbiology-Theory-Lecture-3-Introduction-to-Bacteriology-and-Structure-of-Bacteria-Arabic.pdf"
            },
            {
              number: 4,
              title: "المحاضرة الرابعة - Bacterial Growth",
              type: "PDF",
              url: "files/Microbiology/Microbiology-Theory-Lecture-4-Bacterial-Growth.pdf",
              downloadName: "Microbiology-Theory-Lecture-4-Bacterial-Growth.pdf",
              tutorId: "microbiology-theory-4",
              translatedUrl: "files-translated/Microbiology/Microbiology-Theory-Lecture-4-Bacterial-Growth.pdf",
              translatedDownloadName: "Microbiology-Theory-Lecture-4-Bacterial-Growth-Arabic.pdf"
            },
            {
              number: 5,
              title: "المحاضرة الخامسة - Staphylococci & Streptococci",
              type: "PDF",
              url: "files/Microbiology/Microbiology-Theory-Lecture-5-Staphylococci-and-Streptococci.pdf",
              downloadName: "Microbiology-Theory-Lecture-5-Staphylococci-and-Streptococci.pdf",
              tutorId: "microbiology-theory-5",
              translatedUrl: "files-translated/Microbiology/Microbiology-Theory-Lecture-5-Staphylococci-and-Streptococci.pdf",
              translatedDownloadName: "Microbiology-Theory-Lecture-5-Staphylococci-and-Streptococci-Arabic.pdf"
            },
            {
              number: 6,
              title: "المحاضرة السادسة - Neisseria & Mycobacterium",
              type: "PDF",
              url: "files/Microbiology/Microbiology-Theory-Lecture-6-Neisseria-and-Mycobacterium.pdf",
              downloadName: "Microbiology-Theory-Lecture-6-Neisseria-and-Mycobacterium.pdf",
              tutorId: "microbiology-theory-6",
              translatedUrl: "files-translated/Microbiology/Microbiology-Theory-Lecture-6-Neisseria-and-Mycobacterium.pdf",
              translatedDownloadName: "Microbiology-Theory-Lecture-6-Neisseria-and-Mycobacterium-Arabic.pdf"
            },
            {
              number: 7,
              title: "المحاضرة السابعة - Clostridia, Gas Gangrene & Anthrax",
              type: "PDF",
              url: "files/Microbiology/Microbiology-Theory-Lecture-7-Clostridia-Gas-Gangrene-and-Anthrax.pdf",
              downloadName: "Microbiology-Theory-Lecture-7-Clostridia-Gas-Gangrene-and-Anthrax.pdf",
              tutorId: "microbiology-theory-7",
              translatedUrl: "files-translated/Microbiology/Microbiology-Theory-Lecture-7-Clostridia-Gas-Gangrene-and-Anthrax.pdf",
              translatedDownloadName: "Microbiology-Theory-Lecture-7-Clostridia-Gas-Gangrene-and-Anthrax-Arabic.pdf"
            }
          ]
        }
      ]
    },
    {
      id: "biochemistry",
      name: "الكيمياء الحياتية",
      description: "التفاعلات الكيميائية في الجسم",
      icon: "biochemistry",
      color: "#a07853",
      lectures: [],
      sections: [
        {
          id: "biochemistry-theory",
          name: "الكيمياء الحياتية نظري",
          description: "المحاضرات النظرية للمادة",
          icon: "biochemistry",
          color: "#a07853",
          lectures: [
            {
              number: 1,
              numberLabel: "مقدمة",
              anchorId: "lecture-introduction",
              title: "مقدمة في الكربوهيدرات",
              type: "PDF",
              url: "files/Biochemistry/Biochemistry-Introduction-Carbohydrates.pdf",
              downloadName: "Biochemistry-Introduction-Carbohydrates.pdf",
              translatedUrl: "files-translated/Biochemistry/Biochemistry-Introduction-Carbohydrates-Arabic.pdf",
              translatedDownloadName: "Biochemistry-Introduction-Carbohydrates-Arabic.pdf",
              tutorId: "biochemistry-theory-lecture-1"
            },
            {
              number: 1,
              title: "المحاضرة الأولى - Enzymes",
              type: "PDF",
              url: "files/Biochemistry/Biochemistry-Lecture-1-Enzymes.pdf",
              downloadName: "Biochemistry-Lecture-1-Enzymes.pdf",
              translatedUrl: "files-translated/Biochemistry/Biochemistry-Lecture-1-Enzymes-Arabic.pdf",
              translatedDownloadName: "Biochemistry-Lecture-1-Enzymes-Arabic.pdf",
              tutorId: "biochemistry-theory-lecture-2",
            }
          ]
        },
        {
          id: "biochemistry-practical",
          name: "الكيمياء الحياتية عملي",
          description: "المحاضرات العملية للمادة",
          icon: "biochemistryLab",
          color: "#43856f",
          lectures: [
            {
              number: 1,
              title: "المحاضرة الأولى",
              type: "محاضرة عملية",
              files: [
                {
                  title: "الملف الأول - مقدمة الكيمياء السريرية وسلامة المختبر",
                  pages: 12,
                  url: "files/Biochemistry/Practical/Biochemistry-Practical-Lecture-1-Part-1.pdf",
                  downloadName: "Biochemistry-Practical-Lecture-1-Part-1.pdf",
                  translatedUrl: "files-translated/Biochemistry/Practical/Biochemistry-Practical-Lecture-1-Part-1.pdf",
                  translatedDownloadName: "Biochemistry-Practical-Lecture-1-Part-1-Arabic.pdf",
                  tutorId: "biochemistry-practical-lecture-1-part-1"
                },
                {
                  title: "الملف الثاني - السلامة وجمع ونقل العينات",
                  pages: 4,
                  url: "files/Biochemistry/Practical/Biochemistry-Practical-Lecture-1-Part-2.pdf",
                  downloadName: "Biochemistry-Practical-Lecture-1-Part-2.pdf",
                  translatedUrl: "files-translated/Biochemistry/Practical/Biochemistry-Practical-Lecture-1-Part-2.pdf",
                  translatedDownloadName: "Biochemistry-Practical-Lecture-1-Part-2-Arabic.pdf",
                  tutorId: "biochemistry-practical-lecture-1-part-2"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "fundamentals-of-nursing",
      name: "أساسيات التمريض",
      description: "مهارات الرعاية ومبادئ التمريض",
      icon: "fundamentals",
      color: "#4c8c9b",
      lectures: [
        {
          number: 1,
          title: "المحاضرة الأولى",
          type: "PDF",
          url: "files/Fundamentals-of-Nursing/Fundamentals-of-Nursing-Lecture-1.pdf",
          downloadName: "Fundamentals-of-Nursing-Lecture-1.pdf",
          translatedUrl: "files-translated/Fundamentals-of-Nursing/Fundamentals-of-Nursing-Lecture-1.pdf",
          translatedDownloadName: "Fundamentals-of-Nursing-Lecture-1-Arabic.pdf",
          tutorId: "fundamentals-lecture-1"
        },
        {
          number: 2,
          title: "المحاضرة الثانية - Nursing Process",
          type: "PDF",
          url: "files/Fundamentals-of-Nursing/Fundamentals-of-Nursing-Lecture-2-Nursing-Process.pdf",
          downloadName: "Fundamentals-of-Nursing-Lecture-2-Nursing-Process.pdf",
          translatedUrl: "files-translated/Fundamentals-of-Nursing/Fundamentals-of-Nursing-Lecture-2-Nursing-Process.pdf",
          translatedDownloadName: "Fundamentals-of-Nursing-Lecture-2-Nursing-Process-Arabic.pdf",
          tutorId: "fundamentals-lecture-2"
        },
        {
          number: 3,
          title: "المحاضرة الثالثة - Vital Signs",
          type: "PDF",
          url: "files/Fundamentals-of-Nursing/Fundamentals-of-Nursing-Lecture-3-Vital-Signs.pdf",
          downloadName: "Fundamentals-of-Nursing-Lecture-3-Vital-Signs.pdf",
          translatedUrl: "files-translated/Fundamentals-of-Nursing/Fundamentals-of-Nursing-Lecture-3-Vital-Signs-Arabic.pdf",
          translatedDownloadName: "Fundamentals-of-Nursing-Lecture-3-Vital-Signs-Arabic.pdf",
          tutorId: "fundamentals-lecture-3"
        }
      ]
    },
    {
      id: "human-rights",
      name: "حقوق وديمقراطية",
      description: "المبادئ المدنية والحقوق الأساسية",
      icon: "rights",
      color: "#8a7898",
      lectures: [],
      book: {
        url: "files/Human-Rights-and-Democracy/Human-Rights-and-Democracy-Book.pdf",
        downloadName: "Human-Rights-and-Democracy-Book.pdf",
        contents: [
          {
            title: "الباب الأول: حقوق الإنسان",
            chapters: [
              {
                title: "الفصل الأول: مفهوم حقوق الإنسان والشرعة الدولية لحقوق الإنسان",
                mabahith: [
                  "التعريف بحقوق الإنسان والآليات الوطنية والإجرائية لتطبيقها",
                  "مفهوم الشرعة الدولية لحقوق الإنسان"
                ]
              },
              {
                title: "الفصل الثاني: الحقوق النوعية والخاصة",
                mabahith: [
                  "حقوق المرأة والطفل والأقليات وذوي الإعاقة في المواثيق الدولية",
                  "الآليات والإجراءات الوطنية لتطبيق الحقوق الخاصة أو النوعية"
                ]
              },
              {
                title: "الفصل الثالث: الانتهاكات الجسيمة لحقوق الإنسان",
                mabahith: [
                  "مكافحة الانتهاكات الجسيمة لحقوق الإنسان",
                  "القانون الدولي الإنساني وحماية حقوق الإنسان في النزاعات",
                  "الانتهاكات الجسيمة لحقوق الإنسان في العراق"
                ]
              },
              {
                title: "الفصل الرابع: مجلس حقوق الإنسان وآليات حماية الحقوق",
                mabahith: [
                  "مجلس حقوق الإنسان وآلية الاستعراض الدوري الشامل",
                  "آليات الحماية الدولية والإقليمية لحقوق الإنسان وسبل المساءلة"
                ]
              },
              {
                title: "الفصل الخامس: التحديات المعاصرة في مجال حقوق الإنسان",
                mabahith: [
                  "التحديات التي تواجه حقوق الإنسان",
                  "الآليات الوطنية والإجرائية لتعزيز حقوق الإنسان"
                ]
              }
            ]
          },
          {
            title: "الباب الثاني: الديمقراطية",
            chapters: [
              {
                title: "الفصل الأول: الديمقراطية: الأصول التاريخية وتطورات المسار",
                mabahith: [
                  "المفاهيم التاريخية لنشأة الديمقراطية وأسسها",
                  "تطور الديمقراطية في العصر الحديث ومستلزماتها",
                  "الديمقراطية في القرن العشرين بين الشمولية والتوسع العالمي",
                  "أنماط الديمقراطية وتطورها في السياقات المعاصرة",
                  "الإسلام والديمقراطية"
                ]
              },
              {
                title: "الفصل الثاني: المؤسسات وآليات الديمقراطية",
                mabahith: [
                  "فصل السلطات ومبادئ الحكم الديمقراطي",
                  "الانتخابات كآلية للديمقراطية",
                  "الأحزاب السياسية",
                  "المجتمع المدني وجماعات الضغط"
                ]
              },
              {
                title: "الفصل الثالث: الديمقراطية في الممارسة",
                mabahith: [
                  "العلاقة بين الديمقراطية والحريات العامة",
                  "ضمانات وتنظيم الحقوق والحريات في النظام الديمقراطي",
                  "الإعلام والديمقراطية"
                ]
              },
              {
                title: "الفصل الرابع: الديمقراطية في السياق المقارن والمعاصر: قضايا وتطبيقات",
                mabahith: [
                  "الأنظمة الديمقراطية المقارنة",
                  "الديمقراطية في العالم النامي: التحديات والنماذج التطبيقية",
                  "التحول الرقمي في الممارسة الديمقراطية (الديمقراطية الرقمية)",
                  "التجربة الديمقراطية في العراق بعد عام 2003"
                ]
              }
            ]
          }
        ]
      }
    },
    { id: "arabic-language", name: "اللغة العربية", description: "اللغة والتعبير والمهارات الكتابية", icon: "arabic", color: "#a66f77", lectures: [] },
    {
      id: "english-language",
      name: "اللغة الإنجليزية",
      description: "اللغة ومفردات التواصل الدراسي",
      icon: "english",
      color: "#5d7d9a",
      lectures: [
        {
          number: 1,
          title: "المحاضرة الأولى",
          type: "PDF",
          url: "files/English-Language/English-Language-Lecture-1.pdf",
          downloadName: "English-Language-Lecture-1.pdf",
          translationUnavailable: true,
          translationMessage: "لا توجد ترجمة لهذه المادة."
        }
      ]
    }
  ],
  students: [
    "احمد سالم حسن زغير",
    "احمد عبدالكاظم عباس كعيد",
    "احمد عصام ياسر جاسم",
    "احمد عميد اسماعيل سوادي",
    "احمد لفتة صاحب فاضل",
    "احمد نعمه يوسف عبدالحسين",
    "احمد واثق جميل عذاب",
    "اديان ضياء حسين",
    "اديان فاهم عجمي ظاهر",
    "استبرق علاء هاشم",
    "اسراء محمد كامل غيدان",
    "اكرام محمد عوده عطيه",
    "اكرم احمد مهدي خضير",
    "النور المبين حسين عليوي عبدالحسين",
    "ام البنين مهدي رزاق احمد",
    "امنه عبد الامير لفته فنجان",
    "امير احسان حيدر مرتضى",
    "انتظار فضل علي حارس",
    "انفال شاكر فشاخ محمد",
    "انوار عبد الكاظم نعمه حسين",
    "ايات احمد عويد حنون",
    "ايات علاوي شخير",
    "ايات علي حسين خنجر",
    "ايات محمود ابراهيم والي",
    "اية فرحان سوادي كاظم",
    "ايمان سيف خالد",
    "ايمان محمد هادي",
    "ايناس معد عمران موسى",
    "ايه حيدر فاضل عباس",
    "ايه عباس فاضل عبد الزهره",
    "ايه نعيم ناجي",
    "ايوب فاضل كاظم ظاهر",
    "باقر علاء حميد جبار",
    "بان سالم عبد ساير",
    "بتول عادل صالح عباس",
    "بتول كامل عبدالساده عبدالحسن",
    "بتول نصير حمزه علوان",
    "بدر عزيز فارس سلمان",
    "بسعاد سالم عبيس",
    "بنين باسم كريم فيروز",
    "بنين حسن هلال ابراهيم",
    "بنين داخل هادي حسون",
    "بنين صبار ياسين سرفان",
    "بنين عقيل خضير بارع",
    "تبارك احمد حميد مانع",
    "تبارك حازم دويح بردي",
    "تبارك حسين فاضل عطيه",
    "تبارك عبد الحسين مهدي سلمان",
    "تبارك كريم عبد المحسن حسن",
    "تقى حيدر جبار شمخي",
    "جعفر جابر هاني رحوم",
    "جعفر خالد حسين علاوي",
    "جنه فاضل مهدي صالح",
    "حسن جواد عطيه عباس",
    "حسن حامد حاكم بدر",
    "حسن حمود دويج كزار",
    "حسن زيد حياوي جعفر",
    "حسن ستار حافظ محمود",
    "حسن عقيل حسين مهدي"
  ],
  latestLectures: [
    {
      course: "المصطلحات الطبية",
      lecture: "المحاضرة الرابعة",
      announcementLabel: "المصطلحات الطبية · الرابعة",
      title: "الجهاز الهضمي (Digestive System)",
      href: "subject.html?id=medical-terminology#lecture-4"
    }
  ],
  notes: []
};
