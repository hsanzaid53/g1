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
          tutorId: "medical-terminology-lecture-4"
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
            },
            {
              number: 2,
              title: "المحاضرة الثانية — سحب الدم (Blood Withdrawal)",
              type: "محاضرة عملية",
              isNew: true,
              files: [
                {
                  title: "ملف المحاضرة — سحب الدم الوريدي",
                  pages: 2,
                  url: "files/Biochemistry/Practical/Biochemistry-Practical-Lecture-2-Blood-Withdrawal.pdf",
                  downloadName: "Biochemistry-Practical-Lecture-2-Blood-Withdrawal.pdf",
                  translatedUrl: "files-translated/Biochemistry/Practical/Biochemistry-Practical-Lecture-2-Blood-Withdrawal-Arabic.pdf",
                  translatedDownloadName: "Biochemistry-Practical-Lecture-2-Blood-Withdrawal-Arabic.pdf",
                  tutorId: "biochemistry-practical-lecture-2"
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
          exerciseSolutions: [
            {
              title: "الورقة 11 — A: اختر الإجابة الصحيحة",
              items: [
                { question: "A nurse ___ patients' blood pressure every morning. (a) check · (b) checks · (c) checking", answer: "(b) checks", explanation: "A nurse مفرد، لذلك نضيف s إلى الفعل في المضارع البسيط." },
                { question: "The laboratory ___ blood samples. (a) analyzes · (b) analyze · (c) analyzing", answer: "(a) analyzes", explanation: "The laboratory مفرد؛ نستخدم الفعل مع s." },
                { question: "Nurses ___ patients with their daily activities. (a) helps · (b) help · (c) helping", answer: "(b) help", explanation: "Nurses جمع؛ نستخدم الفعل بصيغته الأساسية." },
                { question: "The pharmacist ___ medicine to patients. (a) prepare · (b) prepares · (c) preparing", answer: "(b) prepares", explanation: "The pharmacist مفرد؛ نضيف s إلى prepare." },
                { question: "Doctors ___ patients in the emergency department. (a) examines · (b) examine · (c) examining", answer: "(b) examine", explanation: "Doctors جمع؛ نستخدم examine من دون s." }
              ]
            },
            {
              title: "الورقة 11 — B: اكتب الصيغة الصحيحة للفعل",
              items: [
                { question: "The radiology technician (take) ___ X-rays.", answer: "The radiology technician takes X-rays.", explanation: "technician مفرد، لذا take تصبح takes." },
                { question: "A nurse (not give) ___ medicine without a doctor's order.", answer: "A nurse does not give medicine without a doctor's order.", explanation: "مع المفرد نستخدم does not، ثم يأتي الفعل give بصيغته الأساسية." },
                { question: "The laboratory assistant (label) ___ each blood sample.", answer: "The laboratory assistant labels each blood sample.", explanation: "assistant مفرد، لذا label تصبح labels." },
                { question: "Does the nurse check ___ the patient's name before a procedure?", answer: "Does the nurse check the patient's name before a procedure?", explanation: "السؤال مكتمل بهذه الصياغة؛ لا نضيف فعلاً بعد check.", note: "يظهر في ورقة التمرين فراغ زائد بعد check، رغم أن الجملة مكتملة نحويًا. لذلك أُبقيت الجملة الصحيحة من دون إدخال كلمة إضافية." },
                { question: "The doctors (meet) ___ in the conference room every Monday.", answer: "The doctors meet in the conference room every Monday.", explanation: "doctors جمع، لذا نستخدم meet بصيغته الأساسية." }
              ]
            },
            {
              title: "الورقة 11 — C: أكمل باستخدام كلمات الصندوق",
              items: [
                { question: "A nurse ___ in the medical ward.", answer: "works", explanation: "A nurse مفرد؛ نستخدم works." },
                { question: "Hospital staff ___ their hands for patient care.", answer: "clean", explanation: "staff هنا جماعة العاملين؛ يناسبها clean بصيغته الأساسية." },
                { question: "The health educator ___ patients about disease prevention.", answer: "teaches", explanation: "health educator مفرد؛ teach تصبح teaches." },
                { question: "The reception department ___ patients when they arrive.", answer: "receives", explanation: "department مفرد؛ receive تصبح receives." },
                { question: "The nurse ___ each patient's temperature.", answer: "checks", explanation: "The nurse مفرد؛ check تصبح checks." }
              ]
            },
            {
              title: "الورقة 12 — A: اكتب خمس جمل بالمضارع البسيط",
              items: [
                { question: "اكتب أي خمس جمل صحيحة بالمضارع البسيط. هذه أمثلة مقترحة:", answer: "1. I study English every day.\n2. Nurses check patients' vital signs.\n3. The doctor gives health advice.\n4. Hospital staff clean their hands before patient care.\n5. Vaccination protects children from some diseases.", explanation: "هذه أمثلة؛ يمكن كتابة جمل أخرى صحيحة. انتبه إلى إضافة s مع الفاعل المفرد مثل the doctor وvaccination." }
              ]
            },
            {
              title: "الورقة 12 — B: أكمل تمارين القواعد",
              items: [
                { question: "A nurse ___ patients every day. (a) care · (b) cares · (c) caring", answer: "الاختيار المقصود: (b) cares. والصياغة الصحيحة: A nurse cares for patients every day.", explanation: "نضيف s لأن A nurse مفرد.", note: "تبدو كلمة for ساقطة من نص السؤال. الفعل care عند الحديث عن تقديم الرعاية لشخص يأتي عادةً ضمن التعبير care for someone." },
                { question: "The doctor ___ health advice. (a) give · (b) gives · (c) giving", answer: "(b) gives", explanation: "The doctor مفرد؛ نضيف s إلى give." },
                { question: "A pharmacist ___ medicines. (a) dispense · (b) dispenses · (c) dispensing", answer: "(b) dispenses", explanation: "A pharmacist مفرد، والفعل dispense المنتهي بـ se يأخذ s هنا: dispenses." },
                { question: "The pharmacist gives medicine. (Make the sentence negative)", answer: "The pharmacist does not give medicine. / The pharmacist doesn't give medicine.", explanation: "نستخدم does not مع المفرد، ثم نعيد الفعل إلى صيغته الأساسية give." },
                { question: "Health educators teach hygiene. (Make the sentence negative)", answer: "Health educators do not teach hygiene. / Health educators don't teach hygiene.", explanation: "Health educators جمع؛ نستخدم do not ثم الفعل الأساسي teach." },
                { question: "Students learn first aid. (Make question)", answer: "Do students learn first aid?", explanation: "نضع Do قبل الفاعل الجمع، ونبقي learn بصيغته الأساسية." }
              ]
            },
            {
              title: "الورقة 12 — C: أكمل الجمل باستخدام كلمات الصندوق",
              items: [
                { question: "The nurse works in a ___.", answer: "clinic", explanation: "العيادة مكان يعمل فيه الممرض." },
                { question: "Good ___ prevents many diseases.", answer: "hygiene", explanation: "النظافة الجيدة تساعد على الوقاية من أمراض كثيرة." },
                { question: "Doctors care for ___.", answer: "patients", explanation: "الأطباء يعتنون بالمرضى." },
                { question: "___ protects children from some diseases.", answer: "Vaccination", explanation: "التطعيم يحمي الأطفال من بعض الأمراض." },
                { question: "Good ___ helps people stay healthy.", answer: "nutrition", explanation: "التغذية الجيدة تساعد الناس على الحفاظ على صحتهم." },
                { question: "A ___ is a person who prepares and gives prescribed medicines.", answer: "pharmacist", explanation: "الصيدلي يجهز الأدوية الموصوفة ويصرفها." },
                { question: "A place where tests are done on blood and other samples.", answer: "Laboratory", explanation: "المختبر هو المكان الذي تُجرى فيه الفحوص على الدم والعينات الأخرى." }
              ]
            }
          ],
          isNew: true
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
      course: "اللغة الإنجليزية",
      lecture: "المحاضرة الأولى",
      announcementLabel: "اللغة الإنجليزية · المحاضرة الأولى",
      title: "المحاضرة الأولى",
      href: "subject.html?id=english-language#lecture-1"
    },
    {
      course: "الكيمياء الحياتية العملي",
      lecture: "المحاضرة الثانية",
      announcementLabel: "الكيمياء الحياتية العملي · المحاضرة الثانية",
      title: "سحب الدم الوريدي (Blood Withdrawal)",
      href: "subject.html?id=biochemistry-practical#lecture-2"
    }
  ],
  homeworkDays: {
    sunday: [
      {
        name: "المصطلحات الطبية",
        assignments: [
          "امتحان ميد في الملف الأول (المحاضرتان الأولى والثانية).",
          "للمعلومة: آخر ما وصلنا إليه هو المحاضرة الثالثة عن الأمعاء الدقيقة."
        ]
      },
      {
        name: "التشريح النظري",
        assignments: [
          "أكملنا المحاضرة الثانية كاملة.",
          "كويز على الطرف السفلي كاملًا (Lower Limb)، من صفحة 17 إلى صفحة 22 (والصفحتان داخلتان)."
        ]
      },
      {
        name: "الكيمياء الحياتية النظري",
        assignments: [
          "كويز عادي، مو ميد: المحاضرة الأولى كاملةً، ومن المحاضرة الثانية إلى رسم الإنزيمات في صفحة ٨، والرسم داخل ضمن المطلوب."
        ]
      },
      {
        name: "اللغة الإنجليزية",
        assignments: ["حلّ تمارين المحاضرة الثانية."]
      }
    ],
    monday: [
      {
        name: "الأحياء المجهرية العملي",
        assignments: [
          "بحسب ما ذُكر، يوجد كويز مع كل محاضرة.",
          "إذا أُجري الكويز، فالمطلوب من الأوساط الزرعية إلى النقطة الخامسة؛ Transport Media غير داخلة."
        ]
      },
      {
        name: "حقوق الإنسان والديمقراطية",
        assignments: [
          "أكملنا المبحث الأول من الفصل الأول.",
          "المطلوب تحضير المبحث الثاني."
        ]
      },
      {
        name: "الكيمياء الحياتية العملي",
        assignments: [
          "أكملنا محاضرة سحب الدم (المحاضرة الثانية).",
          "لم يُذكر وجود كويز؛ يُفضّل قراءة المحاضرة الثانية، وهي ورقة واحدة فقط."
        ]
      },
      { name: "الإرشاد التربوي", assignments: [] }
    ],
    tuesday: [
      {
        name: "دوام المستشفى",
        details: "التدريب يكون ضمن أساسيات التمريض أو التمريض الباطني، بحسب توزيع المستشفى.",
        assignments: []
      }
    ],
    wednesday: [
      { name: "أساسيات التمريض", assignments: [] },
      { name: "الأحياء المجهرية النظري", assignments: [] },
      { name: "التمريض الباطني النظري", assignments: [] }
    ],
    thursday: [
      { name: "اللغة العربية", assignments: [] },
      {
        name: "التشريح العملي",
        assignments: [
          "وصلنا في المحاضرة الثانية إلى صفحة 20؛ الصفحة غير داخلة كاملةً، والمطلوب منها الرسمان الموجودان في أعلاها فقط.",
          "كويز من بداية المحاضرة الثانية (صفحة 12) إلى صفحة 16، والصفحتان 12 و16 داخلتان."
        ]
      },
      { name: "الإرشاد التربوي", assignments: [] }
    ]
  },
  notes: []
};
