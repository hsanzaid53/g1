from pathlib import Path
from io import BytesIO
import re
import arabic_reshaper
from bidi.algorithm import get_display
from pypdf import PdfReader, PdfWriter
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

SOURCE = Path("files/Biochemistry/Biochemistry-Lecture-1-Carbohydrates.pdf")
OUTPUT = Path("output/pdf/Biochemistry-Carbohydrates-Word-by-Word-Arabic.pdf")
TOKEN_RE = re.compile(r"[A-Za-z]+(?:[-'][A-Za-z0-9]+)*(?:\.[A-Za-z]+)*\.?|[A-Za-z0-9]*\d+[A-Za-z0-9]*|[αβ]")

DICTIONARY_TEXT = r"""
a|أداة نكرة
about|حول
according|وفقاً لـ
acid|حمض
active|نشط
activity|نشاط
aglycan|أجلايكون (الجزء غير السكري)
ahmed|أحمد
alcohol|كحول
aldehyde|ألدهيد
aldoses|ألدوزات
aldotriose|ألدوتريوز
all|جميع
allowing|مما يسمح بـ
allows|يتيح
also|أيضاً
amounts|كميات
amylase|أميلوز (كما ورد في الأصل)
amylopectin|أميلوبكتين
an|أداة نكرة
and|و
animals|حيوانات
anomeric|أنوميري
anomers|أنومرات
another|آخر
are|تكون
around|حول
arthropods|مفصليات الأرجل
as|بوصفه
assist|مساعد
associated|مرتبط
asymmetric|غير متماثل
asymmetrical|غير متماثل
at|عند
atom|ذرة
atoms|ذرات
attached|مرتبط
axial|محوري
backbone|هيكل
bacteria|بكتيريا
be|يكون
bearing|الحامل لـ
beets|شمندر سكري
between|بين
bio|حياتية
block|وحدة بنائية
blocks|وحدات بنائية
boat|قارب
body|الجسم
bond|رابطة
bonds|روابط
brances|تفرعات
branch|تفرع
branched|متفرع
branching|تفرّع
building|بناء
but|لكن
by|بواسطة
called|يُسمى
can|يمكن
cane|قصب
carbohydrate|كربوهيدرات
carbohydrates|الكربوهيدرات
carbon|كربون
carbons|ذرات كربون
carbonyl|كربونيل
cardiac|قلبي
cases|حالات
category|فئة
cause|يسبب
cell|خلية
cell-cell|من خلية إلى خلية
cells|خلايا
cellular|خلوي
cellulose|سليلوز
chains|سلاسل
chair|كرسي
change|يتغير
chemical|كيميائي
chemistry|كيمياء
chiral|كيرالي
chitin|كيتين
cho|كربوهيدرات (CHO)
classifications|تصنيفات
classified|تُصنّف
cnh2non|الصيغة العامة CₙH₂ₙOₙ
coarse|عملية (كما ورد في الأصل)
coiling|التفاف
college|كلية
combine|تتحد
commonly|شائعاً
compact|متراص
compactness|التراص
component|مكوّن
compos|مكوّن
composed|مكوّن
compound|مركب
compounds|مركبات
condensation|تكاثف
configuration|ترتيب فراغي
configurations|ترتيبات فراغية
conformation|شكل فراغي
conformations|أشكال فراغية
consists|يتكوّن
contain|تحتوي
containing|يحتوي على
conversion|تحويل
correctly|على نحو أدق
covalent|تساهمي
crucial|أساسي
cupric|نحاسي ثنائي التكافؤ
cuprous|نحاسي أحادي التكافؤ
cyclic|حلقي
d|الترميز D
d-conformation|التشكيل D
d-deoxyribose|دي أوكسي ريبوز
d-galactose|دي غالاكتوز
d-glucose|دي غلوكوز
d-mannose|دي مانوز
d-ribose|دي ريبوز
dahlias|أزهار الداليا
defects|خلل
degradation|تحلل
degree|درجة
deoxy|منقوص الأكسجين
deoxyribose|ديوكسي ريبوز
department|قسم
depending|اعتماداً على
depicted|مُمثّل
described|موصوف
dextran|ديكستران
dextrin|ديكسترين
dextro|يميني
diabetes|داء السكري
diagrams|مخططات
diasteriomers|متماكبات فراغية غير مرآتية
differ|تختلف
different|مختلف
digitoxin|ديجيتوكسين
dihydroxyacetone|ثنائي هيدروكسي أسيتون
disaccharides|سكريات ثنائية
diseases|أمراض
distinct|متميز
dm|داء السكري (DM)
dna|الحمض النووي DNA
downward|إلى الأسفل
dr|دكتور
drawn|مرسوم
during|أثناء
e|حرف E
each|كل
ed|نهاية كلمة مكوّن في النص المستخرج
effect|أثر
either|إما
elemenation|إزالة
elements|عناصر
enantiomers|متقابلات مرآتية
energy|طاقة
epimerization|تحوّل إبميري
epimers|إبميرات
equal|متساوٍ
equatorial|استوائي
erythrose|إريثروز
etc|إلخ
every|كل
example|مثال
examples|أمثلة
except|باستثناء
exceptions|استثناءات
exclusively|حصراً
exist|توجد
exoskeleton|هيكل خارجي
far|بعيد
farthest|الأبعد
few|قليل
fischer|فيشر
five|خمسة
five-membered|خماسي الحلقة
for|لـ
form|شكل
formation|تكوين
formed|متكوّن
forming|تكوين
forms|أشكال
formula|صيغة
found|موجود
four|أربعة
free|حر
from|من
fructose|فركتوز
fuel|مصدر للطاقة
furan|فوران
furanose|فورانوز
furanoses|فورانوزات
g|حرف G
galactose|غالاكتوز
general|عام
generate|يُنشئ
glucose|غلوكوز
glyceraldehyde|غليسرألدهيد
glycerol|غليسرول
glycogen|غلايكوجين
glycolipids|دهون سكرية
glycoproteins|بروتينات سكرية
glycoside|غليكوسيد
glycosides|غليكوسيدات
glycosidic|غليكوسيدي
group|مجموعة
groups|مجموعات
h|رمز H للهيدروجين
has|له
have|لديها
haworth|هاوورث
hemiacetal|نصف أسيتال
hemiacetals|أنصاف أسيتال
hemiketal|نصف كيتال
hemiketals|أنصاف كيتال
heptose|هيبتوز
heteropolysaccharides|عديدات سكاريد متغايرة
hexose|هكسوز
high|مرتفع
highly|بدرجة عالية
homopolymer|بوليمر متجانس
homopolysaccharides|عديدات سكاريد متجانسة
hor|صيغة HOR لمجموعة كحولية
however|مع ذلك
humans|البشر
hundreds|مئات
hydrolysis|تحلل مائي
hydroxyl|هيدروكسيل
i-monosaccharides|السكريات الأحادية
identical|مطابق
identified|محدّد
if|إذا
ii-disaccharides|السكريات الثنائية
iii-polysaccharides|عديدات السكاريد
image|صورة
importance|أهمية
important|مهم
in|في
indicators|كواشف
into|إلى
intramolecular|داخل الجزيء
introduction|مقدمة
inulin|إينولين
invertebrates|لافقاريات
involves|يتضمن
ions|أيونات
is|هو
isomers|متماكبات
it|هو
its|خاصته
jasim|جاسم
joined|مرتبطة
ketone|كيتون
ketoses|كيتوزات
ketotriose|كيتوتريوز
key|أساسي
kufa|الكوفة
l|الترميز L
l-conformation|التشكيل L
lactose|لاكتوز
large|كبير
least|الأقل
left|يسار
light|ضوء
linkage|رابطة
linkages|روابط
linked|مرتبط
lipid|دهن
little|قليل
lower|أقل
main|رئيسي
major|رئيسي
maltose|مالتوز
mammals|ثدييات
mannose|مانوز
many|كثير
mellitus|ميليتس
metabolism|استقلاب
methods|طرق
milk|حليب
mirror|مرآة
mirror-image|صورة مرآة
mixture|مزيج
moieties|مجموعات وظيفية
moiety|مجموعة وظيفية
molecular|جزيئي
molecule|جزيء
molecules|جزيئات
monomeric|أحادي الوحدات
monomers|وحدات أحادية
monosaccharide|سكر أحادي
monosaccharides|سكريات أحادية
more|أكثر
most|معظم
much|كثير
mutarotation|تدوّر أنوميري متبادل
n-acetyl-d-glucosamine|إن-أسيتيل-دي-غلوكوزامين
n-glycosidic|إن-غليكوسيدي
name|اسم
nature|الطبيعة
nearest|الأقرب
neighboring|المجاورة
neuraminic|نيورامينيك
nitrogen|نيتروجين
non|غير
nonose|نونوز
not|ليس
number|عدد
numbering|ترقيم
nursing|التمريض
occur|توجد
occurring|تحدث
occurs|يحدث
of|من
oh|مجموعة هيدروكسيل (OH)
oligosaccharides|سكريات قليلة التعدد
on|على
one|واحد
only|فقط
open|تنفتح
optical|بصري
optically|بصرياً
or|أو
organic|عضوي
orientation|اتجاه
osmolarity|أسمولارية
other|آخر
pentose|بنتوز
phenol|فينول
physiogically|فسيولوجياً (كما ورد في الأصل)
physiological|فسيولوجي
places|تضع
plane|مستوى
plant|نبات
plants|نباتات
play|تؤدي دوراً
plotting|رسم
polarized|مستقطب
poly|متعدد
polyhydroxyaldehydes|ألدهيدات متعددة الهيدروكسيل
polyhydroxyketones|كيتونات متعددة الهيدروكسيل
polymer|بوليمر
polymers|بوليمرات
polysaccharide|عديد السكاريد
polysaccharides|عديدات السكاريد
polytechnic|التقنية
predominant|السائد
present|موجود
prevalent|شائع
proceeds|يتتابع
process|عملية
produce|ينتج
product|ناتج
prof|أستاذ
projection|إسقاط
protein|بروتين
pyran|بيران
pyranose|بيرانوز
quantities|كميات
racemic|راسيـمي
react|تتفاعل
reactive|تفاعلي
reagent|كاشف
recognition|تعرّف
reduce|يختزل
reduced|مُختزَل
reducing|مختزِل
relationships|علاقات
relevant|مناسبة
resemble|يشبه
resembles|يشبه
residues|وحدات سكرية متبقية
respectively|على التوالي
result|نتيجة
resultant|الناتج
results|ينتج
ribose|ريبوز
ribulose|ريبولوز
right|يمين
ring|حلقة
rings|حلقات
role|دور
rotate|يدور
rotation|دوران
same|نفس
second|ثانٍ
sedoheptulose|سيدوهيبتولوز
several|عدة
sialic|سياليك
significance|أهمية
simplest|الأبسط
single|واحد
six|ستة
six-membered|سداسي الحلقة
small|صغير
solution|محلول
spatial|فراغي
spontaneously|تلقائياً
stable|مستقر
stage|مرحلة
starch|نشا
sterioisomerism|تصاوغ فراغي (كما ورد في الأصل)
steroid|ستيرويدي
sterol|ستيرول
storage|تخزين
stored|مخزّن
structural|بنيوي
structure|تركيب
structures|تراكيب
style|أسلوب
such|مثل
sucrose|سكروز
sugar|سكر
sugars|سكريات
ten|عشرة
termed|يُسمى
tetrose|تتروز
than|من
that|الذي
the|الـ
their|الخاصة بها
theoretical|نظري
therefore|لذلك
these|هذه
they|هي
this|هذا
those|تلك
through|عبر
tissues|أنسجة
to|إلى
towards|باتجاه
triose|تريوز
twayej|طويج
two|اثنان
type|نوع
types|أنواع
unbranched|غير متفرع
units|وحدات
used|مستخدمة
varied|متنوعة
very|جداً
volume|حجم
wall|جدار
weight|وزن
when|عندما
which|الذي
while|بينما
will|سوف
with|مع
xylulose|زيولولوز
yeast|خميرة
yielding|مؤدياً إلى
c|رمز C للكربون
n|عدد الوحدات
o|رمز O للأكسجين
α|ألفا
β|بيتا
hcl|حمض الهيدروكلوريك (HCl)
rna|الحمض النووي الريبي RNA
msc|ماجستير علوم
assist.prof.dr|أستاذ مساعد دكتور
assist.prof.dr.ahmed|الأستاذ المساعد الدكتور أحمد
2number|العدد
cnh|صيغة CₙH₂ₙOₙ
2non|صيغة CₙH₂ₙOₙ
encountered|يُصادَف
re-close|تُغلق مجدداً
1st|الأولى
2nd|الثانية
3rd|الثالثة
4th|الرابعة
5th|الخامسة
6th|السادسة
7th|السابعة
8th|الثامنة
9th|التاسعة
10th|العاشرة
e.g|مثلاً
"""
GLOSSARY = {}
for line in DICTIONARY_TEXT.splitlines():
    if "|" in line:
        key, value = line.split("|", 1)
        GLOSSARY[key.strip().lower()] = value.strip()

def token_key(token):
    match = re.search(r"[A-Za-z0-9αβ]+(?:[-'][A-Za-z0-9αβ]+)*(?:\.[A-Za-z]+)*", token)
    return match.group(0).lower().rstrip(".") if match else token.lower()

reader = PdfReader(str(SOURCE))
page_texts = [page.extract_text(extraction_mode="layout") or "" for page in reader.pages]
tokens_by_page = [
    [token for line in text.splitlines() for token in TOKEN_RE.findall(line)
     if re.search(r"[A-Za-zαβ]", token)]
    for text in page_texts
]
missing = sorted({token_key(t) for page in tokens_by_page for t in page if token_key(t) not in GLOSSARY})
if missing:
    raise SystemExit("Missing glosses: " + ", ".join(missing))

font_dir = Path(r"C:\Windows\Fonts")
pdfmetrics.registerFont(TTFont("Tahoma", str(font_dir / "tahoma.ttf")))
pdfmetrics.registerFont(TTFont("Tahoma-Bold", str(font_dir / "tahomabd.ttf")))
buffer = BytesIO()
PAGE_W, PAGE_H = A4
MARGIN, GAP, COLS = 30, 5, 4
CELL_W = (PAGE_W - 2 * MARGIN - GAP * (COLS - 1)) / COLS
INNER_W = CELL_W - 10
pdf = canvas.Canvas(buffer, pagesize=A4, pageCompression=1)
pdf.setTitle("الكيمياء الحياتية - الكربوهيدرات - ترجمة كلمة بكلمة")
pdf.setSubject("ترجمة عربية فوق الكلمات الإنجليزية مع الاحتفاظ بالصفحات الأصلية")
RESHAPER = arabic_reshaper.ArabicReshaper(configuration={"support_ligatures": True})

def ar(text):
    return get_display(RESHAPER.reshape(text))

def wrap_ar(text, max_width, font_size):
    pieces = text.split()
    if not pieces:
        return [""]
    lines, current = [], ""
    for piece in pieces:
        candidate = (current + " " + piece).strip()
        if current and pdfmetrics.stringWidth(ar(candidate), "Tahoma", font_size) > max_width:
            lines.append(current)
            current = piece
        else:
            current = candidate
    if current:
        lines.append(current)
    return lines

def wrap_en(text, max_width, font_size):
    if pdfmetrics.stringWidth(text, "Tahoma-Bold", font_size) <= max_width:
        return [text]
    parts = re.split(r"(?<=-)", text)
    lines, current = [], ""
    for part in parts:
        candidate = current + part
        if current and pdfmetrics.stringWidth(candidate, "Tahoma-Bold", font_size) > max_width:
            lines.append(current)
            current = part
        else:
            current = candidate
    if current:
        lines.append(current)
    return lines

page_number = 0
cursor_y = 0
source_slide = 0
page_open = False

def footer():
    pdf.setStrokeColor(HexColor("#D9E7E1"))
    pdf.setLineWidth(0.45)
    pdf.line(MARGIN, 27, PAGE_W - MARGIN, 27)
    pdf.setFont("Tahoma", 7)
    pdf.setFillColor(HexColor("#748783"))
    pdf.drawCentredString(PAGE_W / 2, 15, ar(f"الكيمياء الحياتية • ترجمة كلمة بكلمة • صفحة {page_number}"))

def begin_page(slide):
    global page_number, cursor_y, source_slide, page_open
    if page_open:
        footer()
        pdf.showPage()
    page_number += 1
    source_slide = slide
    page_open = True
    pdf.setFillColor(HexColor("#18363C"))
    pdf.setFont("Tahoma-Bold", 12)
    pdf.drawRightString(PAGE_W - MARGIN, PAGE_H - 34, ar("الكيمياء الحياتية | المحاضرة الأولى: الكربوهيدرات"))
    pdf.setFillColor(HexColor("#628178"))
    pdf.setFont("Tahoma", 8)
    pdf.drawRightString(PAGE_W - MARGIN, PAGE_H - 49, ar(f"ترجمة مفردات الصفحة الأصلية {slide:02d}"))
    pdf.setStrokeColor(HexColor("#D9E7E1"))
    pdf.line(MARGIN, PAGE_H - 58, PAGE_W - MARGIN, PAGE_H - 58)
    cursor_y = PAGE_H - 70

def cover():
    global page_number, page_open
    page_number = 1
    page_open = False
    pdf.setFillColor(HexColor("#F3F8F6"))
    pdf.rect(0, 0, PAGE_W, PAGE_H, fill=1, stroke=0)
    pdf.setFillColor(HexColor("#EAF4EF"))
    pdf.roundRect(MARGIN, PAGE_H - 265, PAGE_W - 2 * MARGIN, 155, 18, fill=1, stroke=0)
    pdf.setFillColor(HexColor("#2F7568"))
    pdf.setFont("Tahoma-Bold", 23)
    pdf.drawCentredString(PAGE_W / 2, PAGE_H - 155, ar("الكيمياء الحياتية"))
    pdf.setFillColor(HexColor("#27494B"))
    pdf.setFont("Tahoma-Bold", 18)
    pdf.drawCentredString(PAGE_W / 2, PAGE_H - 190, ar("المحاضرة الأولى: الكربوهيدرات"))
    pdf.setFillColor(HexColor("#758A85"))
    pdf.setFont("Tahoma", 11)
    pdf.drawCentredString(PAGE_W / 2, PAGE_H - 218, "BIOCHEMISTRY • LECTURE 1 • CARBOHYDRATES")
    pdf.setFillColor(HexColor("#29484A"))
    pdf.setFont("Tahoma-Bold", 11)
    pdf.drawRightString(PAGE_W - MARGIN - 12, PAGE_H - 305, ar("طريقة القراءة"))
    pdf.setFont("Tahoma", 10)
    pdf.setFillColor(HexColor("#536A67"))
    notes = [
        "في كل بطاقة، تظهر الترجمة العربية فوق الكلمة الإنجليزية مباشرة.",
        "حافظت على ترتيب الكلمات الإنجليزية كما ورد في المحاضرة.",
        "ترجمة الأدوات وحروف الجر مختصرة وسياقية؛ الصيغ الكيميائية والرموز تبقى كما هي.",
        "تأتي صفحات المحاضرة الأصلية كاملة في نهاية هذا الملف دون تعديل."
    ]
    y = PAGE_H - 332
    for note in notes:
        pdf.drawRightString(PAGE_W - MARGIN - 12, y, ar(note))
        y -= 22
    pdf.setFillColor(HexColor("#7E928D"))
    pdf.setFont("Tahoma", 8)
    pdf.drawCentredString(PAGE_W / 2, 72, "Word-by-word Arabic gloss • Original slides preserved")
    pdf.setStrokeColor(HexColor("#D9E7E1"))
    pdf.line(MARGIN, 27, PAGE_W - MARGIN, 27)
    pdf.setFillColor(HexColor("#748783"))
    pdf.setFont("Tahoma", 7)
    pdf.drawCentredString(PAGE_W / 2, 15, ar("الكيمياء الحياتية • ترجمة كلمة بكلمة • صفحة 1"))
    pdf.showPage()
    page_open = False

def draw_group(words):
    global cursor_y
    translations = [GLOSSARY[token_key(w)] for w in words]
    ar_lines = [wrap_ar(text, INNER_W, 8.8) for text in translations]
    en_lines = [wrap_en(word, INNER_W, 8.2) for word in words]
    height = max(34, 9 + max(map(len, ar_lines))*10.5 + 2 + max(map(len, en_lines))*9.0 + 6)
    if cursor_y - height < 43:
        begin_page(source_slide)
    for col, (word, arabic_lines, english_lines) in enumerate(zip(words, ar_lines, en_lines)):
        x = MARGIN + col * (CELL_W + GAP)
        bottom = cursor_y - height
        pdf.setFillColor(HexColor("#FFFFFF"))
        pdf.setStrokeColor(HexColor("#DCE9E3"))
        pdf.setLineWidth(0.55)
        pdf.roundRect(x, bottom, CELL_W, height, 5, fill=1, stroke=1)
        pdf.setFillColor(HexColor("#397E6E"))
        pdf.setFont("Tahoma", 8.8)
        text_y = cursor_y - 12
        for line in arabic_lines:
            pdf.drawCentredString(x + CELL_W/2, text_y, ar(line))
            text_y -= 10.5
        text_y -= 1
        pdf.setFillColor(HexColor("#29484A"))
        size = 8.2
        for line in english_lines:
            width = pdfmetrics.stringWidth(line, "Tahoma-Bold", size)
            if width > INNER_W:
                size = max(5.6, size * INNER_W / width)
        pdf.setFont("Tahoma-Bold", size)
        for line in english_lines:
            pdf.drawCentredString(x + CELL_W/2, text_y, line)
            text_y -= 9
    cursor_y -= height + 4

cover()
for slide, text in enumerate(page_texts, 1):
    if slide == 1:
        begin_page(1)
    elif cursor_y < PAGE_H - 145:
        begin_page(slide)
    else:
        cursor_y -= 8
        pdf.setFillColor(HexColor("#397E6E"))
        pdf.setFont("Tahoma-Bold", 9)
        pdf.drawRightString(PAGE_W - MARGIN, cursor_y, ar(f"متابعة الصفحة الأصلية {slide:02d}"))
        cursor_y -= 16
        source_slide = slide
    for line in text.splitlines():
        words = [w for w in TOKEN_RE.findall(line) if re.search(r"[A-Za-zαβ]", w)]
        for start in range(0, len(words), COLS):
            draw_group(words[start:start + COLS])

footer()
pdf.save()
gloss_pdf = PdfReader(BytesIO(buffer.getvalue()))
writer = PdfWriter()
for page in gloss_pdf.pages:
    writer.add_page(page)
for page in reader.pages:
    writer.add_page(page)
writer.add_metadata({
    "/Title": "الكيمياء الحياتية - الكربوهيدرات - ترجمة كلمة بكلمة",
    "/Subject": "ترجمة مفردات المحاضرة فوق الكلمات الإنجليزية مع الاحتفاظ بالشرائح الأصلية",
})
OUTPUT.parent.mkdir(parents=True, exist_ok=True)
with OUTPUT.open("wb") as stream:
    writer.write(stream)
print(f"Created {OUTPUT} | pages: {len(writer.pages)} | bytes: {OUTPUT.stat().st_size} | gloss terms: {len(GLOSSARY)}")

