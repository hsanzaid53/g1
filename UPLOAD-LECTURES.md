# رفع المحاضرات من الآيباد

بعد رفع ملفات إعداد الأتمتة إلى GitHub وتفعيل صلاحية الكتابة لـ GitHub Actions مرة واحدة، يصير إضافة المحاضرة برفع ملفات PDF فقط.

## مكان الملف الأصلي والترجمة

ارفع الأصلية إلى `files/AutoUploads/<المادة>/<القسم>/`، وارفع الترجمة المطابقة إلى `files-translated/AutoUploads/<المادة>/<القسم>/`.

مثال للمحاضرة الرابعة من المصطلحات الطبية:

- الأصلية: `files/AutoUploads/medical-terminology/main/Lecture-04.pdf`
- الترجمة: `files-translated/AutoUploads/medical-terminology/main/Lecture-04-AR.pdf`

لازم رقم المحاضرة واسمها يطابقان بين الملفين. الامتداد يكون `.pdf`.

## مجلدات المواد والأقسام

| المادة | القسم | اسم المجلد |
|---|---|---|
| التشريح | العام | `anatomy/main` |
| التمريض الباطني الجراحي | نظري | `medical-surgical-nursing/medical-surgical-theory` |
| التمريض الباطني الجراحي | عملي | `medical-surgical-nursing/medical-surgical-practical` |
| المصطلحات الطبية | العام | `medical-terminology/main` |
| الأحياء المجهرية | نظري | `microbiology/microbiology-theory` |
| الأحياء المجهرية | عملي | `microbiology/microbiology-practical` |
| الكيمياء الحياتية | نظري | `biochemistry/biochemistry-theory` |
| الكيمياء الحياتية | عملي | `biochemistry/biochemistry-practical` |
| أساسيات التمريض | العام | `fundamentals-of-nursing/main` |
| حقوق الإنسان والديمقراطية | العام | `human-rights/main` |
| اللغة العربية | العام | `arabic-language/main` |
| اللغة الإنجليزية | العام | `english-language/main` |

استخدم رقم المحاضرة في الاسم، مثل `Lecture-05.pdf`. اسم الترجمة يكون `Lecture-05-AR.pdf`. يقبل النظام أيضاً `Lecture 5.pdf` و`Lecture 5 AR.pdf`، لكن الصيغة بالشرطة هي الأوضح.

## شنو يصير بعد الرفع؟

GitHub Actions يضيف المحاضرة إلى المادة والقسم، ويحدّث إشعار الرئيسية ووسم «جديد». إذا ما رفعت الترجمة بعد، يظهر زرها برسالة «الترجمة غير متوفرة حالياً». لما ترفع ملف `-AR` لاحقاً، يتحدّث الزر تلقائياً. ما تحتاج تعدّل `data.js` أو `app.js` لكل محاضرة.

ارفع الأصلية إلى مجلدها واضغط **Commit changes**؛ وإذا كانت الترجمة جاهزة، ارفعها من مجلد الترجمات واضغط **Commit changes** مرة ثانية. مو لازم ترفع الملفين بنفس العملية. بعد اكتمال تشغيل Action وتحديث نشر الموقع، تظهر المحاضرة.

## إعداد لمرة واحدة

في إعدادات المستودع على GitHub، افتح **Settings → Actions → General**، ثم فعّل **Read and write permissions** ضمن **Workflow permissions** واحفظ. هذا يسمح للـAction بحفظ فهرس المحاضرات المولّد.
