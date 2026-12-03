export type Topic = "unpaid-wages" | "eviction" | "harassment";
export type Lang = "en" | "ur" | "roman";
export interface CorpusEntry {
  id: string; topic: Topic; title: string; keywords: string[];
  summary_en: string; summary_ur: string; summary_roman: string;
  steps_en: string[]; steps_ur: string[]; steps_roman: string[];
  documents_en: string[]; documents_ur: string[]; documents_roman: string[];
  risk_flags: string[]; source_name: string; provision_label: string; source_url: string;
  version_date: string; verified_by: string; verification_status: "verified_source_checked" | "pending_legal_review";
  act_name: string; section_number: string;
}
const V = "Corpus verification worker (source-checked 2026-12-03); final legal sign-off: Hamna Faisal";
const PTA_WAGES = "https://www.pta.org.pk/download/the-payment-of-wages-act-1936/?wpdmdl=5655&refresh=69b381219eebb1773371681&ind=1697865024568&filename=1697865726wpdm_The Payment of Wages Act, 1936.pdf";
const SINDH_WAGES = "https://www.sindhlaws.gov.pk/setup/publications_SindhCode/PUB-NEW-18-000186.pdf";
const PUNJAB_RENT = "https://www.pta.org.pk/download/the-punjab-rented-premises-act-2009/?wpdmdl=7115&refresh=69e0aba8b4d1d1776331688&ind=1698900366518&filename=The Punjab Rented Premises Act, 2009.pdf";
const SINDH_RENT = "https://www.sindhlaws.gov.pk/DownloadDocument.aspx?PubID=PUB-15-000484&Lang=EN";
const HARASS = "https://www.pta.org.pk/download/the-protection-against-harassment-of-women-at-the-workplace-act-2010/?wpdmdl=7119&refresh=69ad764018cf41772975680&ind=1698900590121&filename=The Protection Against Harassment of Women at the Workplace Act, 2010.pdf";
const CONST = "http://na.gov.pk/uploads/documents/63ea176f52421_610.pdf";

export const CORPUS: CorpusEntry[] = [
{
  id: "wages-01", topic: "unpaid-wages", act_name: "Payment of Wages Act, 1936 (Punjab-adapted)", section_number: "Section 5 (with Section 4)",
  title: "Time limit for paying wages — 7th/10th day rule (Punjab)",
  keywords: ["wages","salary","tankhwa","pay","unpaid","mahinay","month","employer","delay","termination","nokri","naukri","mazdoor"],
  summary_en: "Under the Payment of Wages Act 1936 as adapted for Punjab, wage-periods cannot exceed one month, and wages must be paid before the 7th day after the wage-period ends (fewer than 1,000 persons employed) or the 10th day (other establishments). If the employer terminates employment, earned wages must be paid before the second working day after termination.",
  summary_ur: "پنجاب کے لیے نافذ پیمنٹ آف ویجز ایکٹ 1936 کے تحت اجرت کی مدت ایک ماہ سے زیادہ نہیں ہو سکتی، اور اجرت مدت ختم ہونے کے بعد 7ویں دن (1000 سے کم ملازمین) یا 10ویں دن سے پہلے ادا کرنا ہوتی ہے۔ ملازمت ختم ہونے پر کمائی ہوئی اجرت دوسرے کاروباری دن سے پہلے ادا کرنا ہوتی ہے۔",
  summary_roman: "Punjab ke liye naafiz Payment of Wages Act 1936 ke tehat ujrat ki muddat aik mah se zyada nahi ho sakti, aur ujrat muddat khatam honay ke baad 7th din (1000 se kam mulazmeen) ya 10th din se pehle ada karni hoti hai. Mulazmat khatam honay par kamai hui ujrat doosray karobari din se pehle ada karni hoti hai.",
  steps_en: ["Note your wage-period and the date wages were due under the 7th/10th day rule.", "Write to the employer asking for payment; keep a dated copy.", "If unpaid, prepare a claim to the Authority under Section 15 — within the 3-year limit.", "If terminated, note the termination date; wages were due by the second working day after it."],
  steps_ur: ["اجرت کی مدت اور 7/10 دن کے اصول کے تحت واجب الادا تاریخ لکھیں۔", "آجر کو ادائیگی کے لیے تحریری طور پر لکھیں اور تاریخ کے ساتھ نقل رکھیں۔", "اگر ادائیگی نہ ہو تو سیکشن 15 کے تحت اتھارٹی میں دعویٰ تیار کریں — 3 سال کی حد کے اندر۔", "ملازمت ختم ہوئی ہو تو تاریخ لکھیں؛ اجرت دوسرے کاروباری دن تک واجب تھی۔"],
  steps_roman: ["Ujrat ki muddat aur 7/10 din ke usool ke tehat wajib-ul-ada tareekh likhen.", "Employer ko adaigi ke liye tehreeri tor par likhen aur tareekh ke saath copy rakhen.", "Agar adaigi na ho to Section 15 ke tehat Authority mein claim tayyar karen — 3 saal ki hadd ke andar.", "Mulazmat khatam hui ho to tareekh likhen; ujrat doosray karobari din tak wajib thi."],
  documents_en: ["Appointment letter / contract", "Pay slips or salary record", "Bank statements", "Attendance record if available", "Termination letter if applicable", "Written demand to employer"],
  documents_ur: ["تقرری کا خط / معاہدہ", "پے سلپس یا تنخواہ کا ریکارڈ", "بینک اسٹیٹمنٹس", "حاضری کا ریکارڈ (اگر ہو)", "برطرفی کا خط (اگر لاگو ہو)", "آجر کو تحریری مطالبہ"],
  documents_roman: ["Appointment letter / contract", "Payslips ya salary record", "Bank statements", "Hazri ka record (agar ho)", "Termination letter (agar lagu ho)", "Employer ko tehreeri mutalba"],
  risk_flags: ["coverage-definitions", "province-punjab"],
  source_name: "Payment of Wages Act, 1936 (Act IV of 1936), Punjab-adapted text", provision_label: "Section 5 (with Section 4)", source_url: PTA_WAGES,
  version_date: "1936; Punjab adaptation incl. Punjab Payment of Wages (Amendment) Act 2014 (VII of 2014)", verified_by: V, verification_status: "verified_source_checked"
},
{
  id: "wages-02", topic: "unpaid-wages", act_name: "Payment of Wages Act, 1936 (Punjab-adapted)", section_number: "Section 15 (with Section 7)",
  title: "Claim delayed wages or illegal deductions from the Authority (Punjab)",
  keywords: ["wages","salary","claim","deduction","authority","tankhwa","katauti","compensation","labour court","unpaid"],
  summary_en: "Section 15 lets an employed person apply to the appointed Authority where wages were deducted contrary to the Act or payment was delayed, including provident fund/gratuity dues. The application must normally be made within three years; the Authority hears both sides and can direct refund/payment of delayed wages with compensation. Section 7 allows only deductions authorised by the Act.",
  summary_ur: "سیکشن 15 ملازم کو اتھارٹی میں درخواست دینے کا حق دیتا ہے جہاں اجرت قانون کے خلاف کاٹی گئی ہو یا ادائیگی میں تاخیر ہوئی ہو۔ درخواست عام طور پر تین سال کے اندر دینا ہوتی ہے؛ اتھارٹی دونوں فریقوں کو سن کر بقایا اجرت اور معاوضے کی ادائیگی کا حکم دے سکتی ہے۔ سیکشن 7 صرف قانون میں مجاز کٹوتیوں کی اجازت دیتا ہے۔",
  summary_roman: "Section 15 mulazim ko Authority mein darkhwast denay ka haq deta hai jahan ujrat qanoon ke khilaf kati gayi ho ya adaigi mein takheer hui ho. Darkhwast aam tor par teen saal ke andar deni hoti hai; Authority dono fareeqon ko sun kar baqaya ujrat aur muawzay ki adaigi ka hukm de sakti hai. Section 7 sirf qanoon mein majaz kataution ki ijazat deta hai.",
  steps_en: ["List each unpaid wage-period and amount; check any deduction against Section 7 authorised kinds.", "Apply to the Authority for your area within 3 years (yourself, or via lawyer / authorised union official / Inspector).", "Attend the hearing with documents; the Authority hears you and the employer.", "Appeal lies to the Labour Court within 30 days (Section 17); an employer appeal needs a deposit certificate."],
  steps_ur: ["ہر غیر ادا شدہ مدت اور رقم لکھیں؛ کٹوتی کو سیکشن 7 سے جانچیں۔", "3 سال کے اندر اپنے علاقے کی اتھارٹی میں درخواست دیں۔", "دستاویزات کے ساتھ سماعت میں حاضر ہوں۔", "اپیل لیبر کورٹ میں 30 دن کے اندر ہوتی ہے (سیکشن 17)۔"],
  steps_roman: ["Har ghair ada shuda muddat aur raqam likhen; katauti ko Section 7 se janchen.", "3 saal ke andar apne ilaqay ki Authority mein darkhwast den.", "Dastavezat ke saath samaat mein hazir hon.", "Appeal Labour Court mein 30 din ke andar hoti hai (Section 17)."],
  documents_en: ["CNIC copy", "Proof of employment", "Pay slips showing deductions", "Bank statements", "Attendance record"],
  documents_ur: ["شناختی کارڈ کی نقل", "ملازمت کا ثبوت", "کٹوتی دکھانے والی پے سلپس", "بینک اسٹیٹمنٹس", "حاضری کا ریکارڈ"],
  documents_roman: ["CNIC copy", "Mulazmat ka saboot", "Katauti dikhanay wali payslips", "Bank statements", "Hazri ka record"],
  risk_flags: ["three-year-limit", "coverage-definitions"],
  source_name: "Payment of Wages Act, 1936 (Act IV of 1936), Punjab-adapted text", provision_label: "Section 15 (with Section 7)", source_url: PTA_WAGES,
  version_date: "1936; Punjab adaptation incl. Amendment Act 2014 (VII of 2014)", verified_by: V, verification_status: "verified_source_checked"
},
{
  id: "wages-03", topic: "unpaid-wages", act_name: "Sindh Payment of Wages Act, 2015", section_number: "Section 15 (with Section 5)",
  title: "Sindh: claim delayed wages from the Authority",
  keywords: ["wages","salary","sindh","karachi","claim","authority","tankhwa","unpaid"],
  summary_en: "The Sindh Payment of Wages Act, 2015 (Sindh Act VI of 2017) mirrors the 7th/10th day payment rule and provides a Section 15 claim to the Authority (Commissioner for Workmen's Compensation or a Labour Directorate officer not below BPS-18). Claims must be filed within three years; the Authority can order payment with compensation up to ten times the amount deducted.",
  summary_ur: "سندھ پیمنٹ آف ویجز ایکٹ 2015 (سندھ ایکٹ VI 2017) 7/10 دن کا اصول دیتا ہے اور سیکشن 15 کے تحت اتھارٹی میں دعویٰ فراہم کرتا ہے۔ دعویٰ تین سال کے اندر دائر کرنا ہوتا ہے؛ اتھارٹی کاٹی گئی رقم کے دس گنا تک معاوضے کا حکم دے سکتی ہے۔",
  summary_roman: "Sindh Payment of Wages Act 2015 (Sindh Act VI 2017) 7/10 din ka usool deta hai aur Section 15 ke tehat Authority mein claim faraham karta hai. Claim teen saal ke andar darj karna hota hai; Authority kati gayi raqam ke das guna tak muawzay ka hukm de sakti hai.",
  steps_en: ["Confirm the workplace is in Sindh; note each unpaid period and due date (Section 5).", "Apply to the Section 15 Authority within 3 years.", "Present employment and payment proof at the hearing.", "Appeal to the Labour Court within 30 days (Section 17)."],
  steps_ur: ["یقینی بنائیں کام کی جگہ سندھ میں ہے؛ ہر غیر ادا شدہ مدت لکھیں۔", "3 سال کے اندر سیکشن 15 اتھارٹی میں درخواست دیں۔", "سماعت میں ملازمت اور ادائیگی کا ثبوت پیش کریں۔", "لیبر کورٹ میں 30 دن کے اندر اپیل کریں۔"],
  steps_roman: ["Yaqeeni banayen kaam ki jagah Sindh mein hai; har ghair ada shuda muddat likhen.", "3 saal ke andar Section 15 Authority mein darkhwast den.", "Samaat mein mulazmat aur adaigi ka saboot pesh karen.", "Labour Court mein 30 din ke andar appeal karen."],
  documents_en: ["CNIC copy", "Employment proof", "Pay slips", "Bank statements", "Attendance record"],
  documents_ur: ["شناختی کارڈ کی نقل", "ملازمت کا ثبوت", "پے سلپس", "بینک اسٹیٹمنٹس", "حاضری کا ریکارڈ"],
  documents_roman: ["CNIC copy", "Mulazmat ka saboot", "Payslips", "Bank statements", "Hazri ka record"],
  risk_flags: ["province-sindh", "three-year-limit"],
  source_name: "Sindh Payment of Wages Act, 2015 — Government of Sindh, Law Department", provision_label: "Section 15 (with Section 5)", source_url: SINDH_WAGES,
  version_date: "Sindh Act VI of 2017, 22 March 2017 (Act of 2015)", verified_by: V, verification_status: "verified_source_checked"
},
{
  id: "wages-04", topic: "unpaid-wages", act_name: "Sindh Payment of Wages Act, 2015", section_number: "Section 6 (with Section 7)",
  title: "Sindh: wages by bank transfer with pay slip",
  keywords: ["wages","salary","sindh","bank","payslip","cheque","tankhwa","payment"],
  summary_en: "Section 6 of the Sindh Payment of Wages Act, 2015 requires wages to be paid through crossed cheque or bank transfer of a scheduled/commercial bank, with a pay slip showing details. Section 7 allows only listed deductions. Keep bank records and pay slips as proof for any Section 15 claim.",
  summary_ur: "سندھ ایکٹ کی سیکشن 6 کے تحت اجرت کراسڈ چیک یا بینک ٹرانسفر سے تفصیلی پے سلپ کے ساتھ ادا کرنا ہوتی ہے۔ سیکشن 7 صرف درج کٹوتیوں کی اجازت دیتا ہے۔ بینک ریکارڈ اور پے سلپس ثبوت کے طور پر محفوظ رکھیں۔",
  summary_roman: "Sindh Act ki Section 6 ke tehat ujrat crossed cheque ya bank transfer se tafseeli payslip ke saath ada karni hoti hai. Section 7 sirf darj kataution ki ijazat deta hai. Bank record aur payslips saboot ke tor par mehfooz rakhen.",
  steps_en: ["Ask the employer in writing for bank payment and a detailed pay slip if paid in cash without record.", "Save every pay slip and bank credit.", "Compare deductions against Section 7; query unexplained deductions in writing.", "Use the records in a Section 15 claim if payment is delayed."],
  steps_ur: ["اگر نقد ادائیگی بغیر ریکارڈ ہو تو بینک ادائیگی اور پے سلپ تحریری طور پر مانگیں۔", "ہر پے سلپ اور بینک کریڈٹ محفوظ رکھیں۔", "کٹوتیوں کو سیکشن 7 سے جانچیں۔", "تاخیر پر سیکشن 15 دعوے میں یہ ریکارڈ استعمال کریں۔"],
  steps_roman: ["Agar naqad adaigi baghair record ho to bank adaigi aur payslip tehreeri tor par mangen.", "Har payslip aur bank credit mehfooz rakhen.", "Kataution ko Section 7 se janchen.", "Takheer par Section 15 claim mein yeh record istemal karen."],
  documents_en: ["Pay slips", "Bank statements", "Written requests for pay slips", "Employment contract"],
  documents_ur: ["پے سلپس", "بینک اسٹیٹمنٹس", "پے سلپ کی تحریری درخواستیں", "ملازمت کا معاہدہ"],
  documents_roman: ["Payslips", "Bank statements", "Payslip ki tehreeri darkhwasten", "Employment contract"],
  risk_flags: ["province-sindh"],
  source_name: "Sindh Payment of Wages Act, 2015 — Government of Sindh, Law Department", provision_label: "Section 6 (with Section 7)", source_url: SINDH_WAGES,
  version_date: "Sindh Act VI of 2017, 22 March 2017 (Act of 2015)", verified_by: V, verification_status: "verified_source_checked"
},
{
  id: "tenancy-01", topic: "eviction", act_name: "Punjab Rented Premises Act, 2009", section_number: "Section 15",
  title: "Punjab: eviction only on listed grounds",
  keywords: ["eviction","evict","landlord","rent","tenant","kiraya","ghar","makaan","notice","nikala","punjab","lahore","khali","karwa"],
  summary_en: "Section 15 of the Punjab Rented Premises Act 2009 lists the grounds on which a landlord may seek eviction: tenancy period expired; rent not paid/tendered within 30 days after the Section 7 period; breach of a tenancy term; violation of tenant obligations; use for a different purpose; or subletting without prior written consent. Eviction disputes go to the Rent Tribunal.",
  summary_ur: "پنجاب رینٹڈ پریمیسز ایکٹ 2009 کی سیکشن 15 بے دخلی کی وجوہات درج کرتی ہے: مدت ختم ہونا؛ مقررہ مدت کے 30 دن کے اندر کرایہ نہ دینا؛ شرائط کی خلاف ورزی؛ کرایہ دار کی ذمہ داریوں کی خلاف ورزی؛ مختلف مقصد کے لیے استعمال؛ یا تحریری اجازت کے بغیر ذیلی کرایہ داری۔ تنازعات رینٹ ٹریبونل میں جاتے ہیں۔",
  summary_roman: "Punjab Rented Premises Act 2009 ki Section 15 be-dakhli ki wajohaat darj karti hai: muddat khatam hona; muqarrar muddat ke 30 din ke andar kiraya na dena; sharait ki khilaf warzi; kirayadar ki zimma darion ki khilaf warzi; mukhtalif maqsad ke liye istemal; ya tehreeri ijazat ke baghair zeeli kiraya daari. Tanazaat Rent Tribunal mein jatay hain.",
  steps_en: ["Read any eviction notice against the Section 15 grounds — which ground is claimed?", "Check rent dates against Section 7 and the 30-day window in Section 15(b).", "Gather agreement and rent proofs; respond in writing, keeping copies.", "If proceedings start, appear before the Rent Tribunal; seek a lawyer if a hearing date is fixed."],
  steps_ur: ["بے دخلی کے نوٹس کو سیکشن 15 کی وجوہات سے جانچیں۔", "کرایہ کی تاریخیں سیکشن 7 اور 30 دن کی حد سے جانچیں۔", "معاہدہ اور ادائیگی کے ثبوت جمع کریں؛ تحریری جواب دیں۔", "کارروائی شروع ہو تو رینٹ ٹریبونل میں حاضر ہوں اور وکیل سے مشورہ کریں۔"],
  steps_roman: ["Be-dakhli ke notice ko Section 15 ki wajohaat se janchen.", "Kiraya ki tareekhen Section 7 aur 30 din ki hadd se janchen.", "Muahida aur adaigi ke saboot jama karen; tehreeri jawab den.", "Karwai shuru ho to Rent Tribunal mein hazir hon aur wakeel se mashwara karen."],
  documents_en: ["Tenancy agreement", "Rent receipts / bank proofs", "Eviction notice", "Utility bills if any", "CNIC copy"],
  documents_ur: ["کرایہ نامہ", "کرایہ کی رسیدیں / بینک ثبوت", "بے دخلی کا نوٹس", "یوٹیلیٹی بل (اگر ہوں)", "شناختی کارڈ کی نقل"],
  documents_roman: ["Kiraya-nama", "Kiraya ki raseeden / bank saboot", "Be-dakhli ka notice", "Utility bills (agar hon)", "CNIC copy"],
  risk_flags: ["province-punjab", "forceful-eviction", "court-case"],
  source_name: "Punjab Rented Premises Act 2009 (Act VII of 2009)", provision_label: "Section 15", source_url: PUNJAB_RENT,
  version_date: "2009 (17 November 2009)", verified_by: V, verification_status: "verified_source_checked"
},
{
  id: "tenancy-02", topic: "eviction", act_name: "Sind Rented Premises Ordinance, 1979", section_number: "Sections 13 and 15 (with Section 17)",
  title: "Sindh: no eviction except under the Ordinance",
  keywords: ["eviction","landlord","rent","tenant","kiraya","sindh","karachi","notice","ghar","khali"],
  summary_en: "Section 13 of the Sind Rented Premises Ordinance, 1979 provides that no tenant shall be evicted except in accordance with the Ordinance. Under Section 15 a landlord must apply to the Controller, who may order possession only on a listed ground. Frivolous eviction applications can lead to compensation up to ten times the monthly rent (Section 17).",
  summary_ur: "سندھ رینٹڈ پریمیسز آرڈیننس 1979 کی سیکشن 13 کے تحت کوئی کرایہ دار آرڈیننس کے مطابق عمل کے بغیر بے دخل نہیں کیا جا سکتا۔ سیکشن 15 کے تحت مالک مکان کو کنٹرولر میں درخواست دینا ہوتی ہے اور قبضہ صرف درج وجہ پر مل سکتا ہے۔ بے بنیاد درخواست پر ماہانہ کرایہ کے دس گنا تک معاوضہ ہو سکتا ہے (سیکشن 17)۔",
  summary_roman: "Sindh Rented Premises Ordinance 1979 ki Section 13 ke tehat koi kirayadar Ordinance ke mutabiq amal ke baghair be-dakhal nahi kiya ja sakta. Section 15 ke tehat malik makaan ko Controller mein darkhwast deni hoti hai aur qabza sirf darj wajah par mil sakta hai. Be-bunyad darkhwast par mahana kiraya ke das guna tak muawza ho sakta hai (Section 17).",
  steps_en: ["Do not vacate on a verbal demand alone; ask for it in writing.", "Check rent proof against Section 10 (agreed date, else by the 10th of the following month).", "If the landlord applies to the Controller, file a written reply in time and attend hearings.", "Be ready for a Section 16 order to deposit arrears; appeal to District Judge within 30 days (Section 21)."],
  steps_ur: ["زبانی مطالبے پر مکان خالی نہ کریں؛ تحریری مطالبہ مانگیں۔", "کرایہ کا ثبوت سیکشن 10 سے جانچیں۔", "مالک مکان کنٹرولر میں جائے تو وقت پر تحریری جواب دیں۔", "سیکشن 16 کے تحت بقایا جمع کرانے کے حکم کے لیے تیار رہیں؛ اپیل 30 دن کے اندر۔"],
  steps_roman: ["Zabani mutalbay par makaan khali na karen; tehreeri mutalba mangen.", "Kiraya ka saboot Section 10 se janchen.", "Malik makaan Controller mein jaye to waqt par tehreeri jawab den.", "Section 16 ke tehat baqaya jama karanay ke hukm ke liye tayyar rahen; appeal 30 din ke andar."],
  documents_en: ["Tenancy agreement", "Rent receipts", "Landlord notices", "Utility bills", "CNIC copy"],
  documents_ur: ["کرایہ نامہ", "کرایہ کی رسیدیں", "مالک مکان کے نوٹس", "یوٹیلیٹی بل", "شناختی کارڈ کی نقل"],
  documents_roman: ["Kiraya-nama", "Kiraya ki raseeden", "Malik makaan ke notice", "Utility bills", "CNIC copy"],
  risk_flags: ["province-sindh", "forceful-eviction", "court-case"],
  source_name: "Sind Rented Premises Ordinance, 1979 — Government of Sindh, Law Department", provision_label: "Section 13 and Section 15 (with Section 17)", source_url: SINDH_RENT,
  version_date: "1979 (21 November 1979); amendments noted to 2001", verified_by: V, verification_status: "verified_source_checked"
},
{
  id: "tenancy-03", topic: "eviction", act_name: "Punjab Rented Premises Act, 2009", section_number: "Sections 5 and 12",
  title: "Punjab: written agreement; landlord must not cut utilities",
  keywords: ["rent","agreement","landlord","utilities","habitable","kiraya","punjab","registrar","bijli","pani"],
  summary_en: "Section 5 requires letting by a tenancy agreement presented before the Rent Registrar. Section 12 obliges the landlord to keep premises habitable, not cut utilities without just cause, and not enter without reasonable notice; the tenant may apply to the Rent Tribunal for restoration or repair orders.",
  summary_ur: "سیکشن 5 کے تحت کرایہ داری رینٹ رجسٹرار کے سامنے پیش کردہ معاہدے سے ہوتی ہے۔ سیکشن 12 مالک مکان کو مکان قابل رہائش رکھنے، بلا وجہ سہولتیں بند نہ کرنے اور مناسب نوٹس کے بغیر داخل نہ ہونے کا پابند کرتی ہے؛ کرایہ دار رینٹ ٹریبونل سے بحالی یا مرمت کا حکم لے سکتا ہے۔",
  summary_roman: "Section 5 ke tehat kiraya daari Rent Registrar ke samnay pesh karda muahiday se hoti hai. Section 12 malik makaan ko makaan qabil-e-rehaish rakhnay, bila wajah sahulten band na karnay aur munasib notice ke baghair dakhil na honay ka paband karti hai; kirayadar Rent Tribunal se bahali ya marammat ka hukm le sakta hai.",
  steps_en: ["Insist on a written agreement and the Rent Registrar-entered copy.", "Check agreement contents under Section 6 (parties, period, rent, due date, purpose, advance/security).", "Keep rent payment proof; document any utility cut-off.", "Apply to the Rent Tribunal under Section 12(3) for restoration/repair if needed."],
  steps_ur: ["تحریری معاہدہ اور رینٹ رجسٹرار کی نقل مانگیں۔", "معاہدے کے مندرجات سیکشن 6 سے جانچیں۔", "کرایہ ادائیگی کا ثبوت رکھیں؛ سہولت بندش درج کریں۔", "ضرورت پر سیکشن 12(3) کے تحت ٹریبونل میں درخواست دیں۔"],
  steps_roman: ["Tehreeri muahida aur Rent Registrar ki copy mangen.", "Muahiday ke mundarjat Section 6 se janchen.", "Kiraya adaigi ka saboot rakhen; sahulat bandish darj karen.", "Zaroorat par Section 12(3) ke tehat Tribunal mein darkhwast den."],
  documents_en: ["Tenancy agreement + Registrar copy", "Advance/security receipts", "Rent proofs", "Evidence of utility cut-off"],
  documents_ur: ["کرایہ نامہ + رجسٹرار نقل", "ایڈوانس/سیکیورٹی رسیدیں", "کرایہ کے ثبوت", "سہولت بندش کا ثبوت"],
  documents_roman: ["Kiraya-nama + Registrar copy", "Advance/security raseeden", "Kiraya ke saboot", "Sahulat bandish ka saboot"],
  risk_flags: ["province-punjab", "utility-cutoff"],
  source_name: "Punjab Rented Premises Act 2009 (Act VII of 2009)", provision_label: "Section 5 and Section 12", source_url: PUNJAB_RENT,
  version_date: "2009 (17 November 2009)", verified_by: V, verification_status: "verified_source_checked"
},
{
  id: "tenancy-04", topic: "eviction", act_name: "West Pakistan Urban Rent Restriction Ordinance, 1959 framework (KP/Balochistan)", section_number: "No section number claimed",
  title: "KP and Balochistan eviction — pending legal review",
  keywords: ["eviction","rent","khyber","pakhtunkhwa","balochistan","peshawar","quetta","kiraya","ghar"],
  summary_en: "The official KP Code confirms the West Pakistan Urban Rent Restriction Ordinance, 1959 as the KP urban rent framework, and Balochistan's verified 2015 Act covers written, attested, police-registered agreements. Eviction-ground section text for KP and Balochistan has not yet been verified from official texts, so AdlAI does not state section numbers for these provinces. Keep your agreement and rent proofs and seek a local lawyer or Rent Controller office.",
  summary_ur: "سرکاری KP کوڈ 1959 کے شہری کرایہ پابندی آرڈیننس کو خیبر پختونخوا کا فریم ورک قرار دیتا ہے، اور بلوچستان کا 2015 قانون تحریری، تصدیق شدہ اور پولیس میں درج معاہدوں سے متعلق ہے۔ ان صوبوں کی بے دخلی کی دفعات ابھی سرکاری متن سے تصدیق شدہ نہیں، اس لیے عدل اے آئی سیکشن نمبر نہیں بتاتا۔ معاہدہ اور رسیدیں رکھیں اور مقامی وکیل یا رینٹ کنٹرولر سے رجوع کریں۔",
  summary_roman: "Sarkari KP Code 1959 ke shehri kiraya pabandi Ordinance ko Khyber Pakhtunkhwa ka framework qarar deta hai, aur Balochistan ka 2015 qanoon tehreeri, tasdeeq shuda aur police mein darj muahidon se mutaliq hai. In soobon ki be-dakhli ki dafaat abhi sarkari matan se tasdeeq shuda nahi, is liye AdlAI section number nahi batata. Muahida aur raseeden rakhen aur maqami wakeel ya Rent Controller se rujoo karen.",
  steps_en: ["Keep the written agreement and all rent proofs; note any notice date.", "In Balochistan, keep the attested, police-registered agreement and tenant acknowledgement receipt.", "Seek a local lawyer or district Rent Controller office before vacating or signing anything."],
  steps_ur: ["تحریری معاہدہ اور تمام رسیدیں رکھیں؛ نوٹس کی تاریخ لکھیں۔", "بلوچستان میں تصدیق شدہ درج معاہدہ اور رسید محفوظ رکھیں۔", "مکان خالی کرنے یا دستخط کرنے سے پہلے مقامی وکیل یا رینٹ کنٹرولر سے مشورہ کریں۔"],
  steps_roman: ["Tehreeri muahida aur tamam raseeden rakhen; notice ki tareekh likhen.", "Balochistan mein tasdeeq shuda darj muahida aur raseed mehfooz rakhen.", "Makaan khali karnay ya dastakhat karnay se pehle maqami wakeel ya Rent Controller se mashwara karen."],
  documents_en: ["Rent agreement", "Rent receipts / bank proofs", "Landlord notice", "CNIC copy"],
  documents_ur: ["کرایہ نامہ", "کرایہ کی رسیدیں / بینک ثبوت", "مالک مکان کا نوٹس", "شناختی کارڈ کی نقل"],
  documents_roman: ["Kiraya-nama", "Kiraya ki raseeden / bank saboot", "Malik makaan ka notice", "CNIC copy"],
  risk_flags: ["pending-province", "forceful-eviction"],
  source_name: "KP Code, Government of Khyber Pakhtunkhwa (details page)", provision_label: "General — KP/Balochistan urban rent restriction framework (no section number claimed)", source_url: "https://kpcode.kp.gov.pk/homepage/lawDetails/969",
  version_date: "1959 Ordinance (promulgation 23-02-1959 per KP Code)", verified_by: "Hamna Faisal (pending)", verification_status: "pending_legal_review"
},
{
  id: "harassment-01", topic: "harassment", act_name: "Protection Against Harassment of Women at the Workplace Act, 2010", section_number: "Section 2(h) (with 2(e), 2(n))",
  title: "What counts as workplace harassment",
  keywords: ["harassment","workplace","boss","office","sexual","women","tang","pareshan","harasani","complaint"],
  summary_en: "Harassment means any unwelcome sexual advance, request for sexual favors or other verbal/written communication or physical conduct of a sexual nature or sexually demeaning attitudes that interferes with work, creates an intimidating/hostile/offensive environment, punishes refusal, or is made a condition of employment. A complainant may be a woman or a man; workplace includes official work outside the office.",
  summary_ur: "ہراسانی سے مراد کوئی بھی ناپسندیدہ جنسی پیش قدمی، جنسی مراعات کی درخواست، یا جنسی نوعیت کی زبانی/تحریری بات یا عمل ہے جو کام میں رکاوٹ ڈالے، خوفناک یا توہین آمیز ماحول بنائے، انکار پر سزا دے یا ملازمت کی شرط بنایا جائے۔ شکایت کنندہ عورت یا مرد ہو سکتا ہے؛ کام کی جگہ میں دفتر سے باہر سرکاری کام بھی شامل ہے۔",
  summary_roman: "Harasani se murad koi bhi napasandeeda jinsi pesh qadmi, jinsi marayat ki darkhwast, ya jinsi noiyat ki zabani/tehreeri baat ya amal hai jo kaam mein rukawat dalay, khaufnak ya tauheen amez mahol banaye, inkaar par saza de ya mulazmat ki shart banaya jaye. Shikayat kuninda aurat ya mard ho sakta hai; kaam ki jagah mein daftar se bahar sarkari kaam bhi shamil hai.",
  steps_en: ["Write down what happened, when/where, who was present, and effect on work.", "Save messages, emails, screenshots and witness names; do not delete evidence.", "Tell a trusted person; choose informal report or formal complaint.", "If threats, physical contact or stalking: contact police/a lawyer immediately."],
  steps_ur: ["جو ہوا، کب/کہاں، کون موجود تھا اور کام پر اثر لکھیں۔", "پیغامات، ای میلز، اسکرین شاٹس اور گواہ محفوظ رکھیں۔", "قابل اعتماد شخص کو بتائیں؛ غیر رسمی یا رسمی شکایت کا انتخاب کریں۔", "دھمکی، جسمانی رابطہ یا تعاقب ہو تو فوراً پولیس/وکیل سے رابطہ کریں۔"],
  steps_roman: ["Jo hua, kab/kahan, kon mojood tha aur kaam par asar likhen.", "Messages, emails, screenshots aur gawah mehfooz rakhen.", "Qabil-e-aitmaad shakhs ko batayen; ghair rasmi ya rasmi shikayat ka intekhab karen.", "Dhamki, jismani rabta ya taaqub ho to foran police/wakeel se rabta karen."],
  documents_en: ["Dated incident notes", "Messages/emails/screenshots", "Witness names", "Employment proof"],
  documents_ur: ["تاریخ کے ساتھ واقعات کے نوٹس", "پیغامات/ای میلز/اسکرین شاٹس", "گواہوں کے نام", "ملازمت کا ثبوت"],
  documents_roman: ["Tareekh ke saath waqiat ke notes", "Messages/emails/screenshots", "Gawahon ke naam", "Mulazmat ka saboot"],
  risk_flags: ["harassment", "safety-risk", "high-risk-referral", "retaliation"],
  source_name: "Protection Against Harassment of Women at the Workplace Act, 2010 (Act IV of 2010), Punjab-adapted text", provision_label: "Section 2(h) (with Sections 2(e) and 2(n))", source_url: HARASS,
  version_date: "2010 (11 March 2010); Punjab adaptation (III of 2013)", verified_by: V, verification_status: "verified_source_checked"
},
{
  id: "harassment-02", topic: "harassment", act_name: "Protection Against Harassment of Women at the Workplace Act, 2010", section_number: "Sections 3 and 4",
  title: "Inquiry Committee — complaint, inquiry and penalties",
  keywords: ["harassment","committee","inquiry","complaint","penalty","dismissal","workplace","shikayat"],
  summary_en: "Every organisation must have a three-member Inquiry Committee (at least one woman). On a written complaint, charges are communicated within three days, the accused defends within seven days, and reasoned findings go to the Competent Authority within thirty days. Penalties range from censure to dismissal from service and fine; compensation to the complainant can be recovered from the accused.",
  summary_ur: "ہر ادارے میں تین رکنی انکوائری کمیٹی لازم ہے (کم از کم ایک خاتون)۔ تحریری شکایت پر تین دن میں الزامات بتائے جاتے ہیں، ملزم سات دن میں دفاع دیتا ہے، اور تیس دن میں وجوہات کے ساتھ نتائج مجاز اتھارٹی کو جاتے ہیں۔ سزائیں سرزنش سے برطرفی اور جرمانے تک ہیں؛ شکایت کنندہ کو معاوضہ ملزم سے وصول کیا جا سکتا ہے۔",
  summary_roman: "Har idaray mein teen rukni Inquiry Committee lazim hai (kam az kam aik khatoon). Tehreeri shikayat par teen din mein ilzamat bataye jatay hain, mulzim saat din mein difa deta hai, aur tees din mein wajohaat ke saath nataij majaz Authority ko jatay hain. Sazaen sarzanish se bartarfi aur jurmanay tak hain; shikayat kuninda ko muawza mulzim se wasool kiya ja sakta hai.",
  steps_en: ["Find the Inquiry Committee members and Competent Authority; ask HR in writing if unknown.", "Submit a written complaint; keep a dated copy.", "Proceedings are confidential; adverse action against complainants/witnesses is barred.", "Note timelines: charges 3 days, defence 7 days, findings 30 days; appeal to Ombudsperson within 30 days (Section 6)."],
  steps_ur: ["انکوائری کمیٹی اور مجاز اتھارٹی معلوم کریں؛ نامعلوم ہو تو HR سے تحریری طور پر پوچھیں۔", "تحریری شکایت دیں؛ تاریخ کے ساتھ نقل رکھیں۔", "کارروائی خفیہ ہے؛ شکایت کنندہ/گواہوں کے خلاف کارروائی ممنوع ہے۔", "مدتیں لکھیں: الزام 3 دن، دفاع 7 دن، نتائج 30 دن؛ اپیل 30 دن کے اندر۔"],
  steps_roman: ["Inquiry Committee aur majaz Authority maloom karen; namaloom ho to HR se tehreeri tor par poochhen.", "Tehreeri shikayat den; tareekh ke saath copy rakhen.", "Karwai khufiya hai; shikayat kuninda/gawahon ke khilaf karwai mamnoo hai.", "Muddatain likhen: ilzam 3 din, difa 7 din, nataij 30 din; appeal 30 din ke andar."],
  documents_en: ["Written complaint copy", "Evidence file", "Witness list", "Employment documents"],
  documents_ur: ["تحریری شکایت کی نقل", "ثبوت کی فائل", "گواہوں کی فہرست", "ملازمت کی دستاویزات"],
  documents_roman: ["Tehreeri shikayat ki copy", "Saboot ki file", "Gawahon ki fehrist", "Mulazmat ki dastavezat"],
  risk_flags: ["harassment", "retaliation", "high-risk-referral"],
  source_name: "Protection Against Harassment of Women at the Workplace Act, 2010 (Act IV of 2010), Punjab-adapted text", provision_label: "Section 3 and Section 4", source_url: HARASS,
  version_date: "2010 (11 March 2010); Punjab adaptation (III of 2013)", verified_by: V, verification_status: "verified_source_checked"
},
{
  id: "harassment-03", topic: "harassment", act_name: "Protection Against Harassment of Women at the Workplace Act, 2010", section_number: "Section 8 (with Sections 7 and 10)",
  title: "Complain directly to the Ombudsperson",
  keywords: ["harassment","ombudsman","ombudsperson","complaint","workplace","shikayat","mohtasib"],
  summary_en: "Section 8 gives any employee the option to complain either to the Ombudsperson or to the Inquiry Committee. The Ombudsperson issues show-cause within three days, the accused defends within five days, and the Ombudsperson can impose minor/major penalties with Civil-Court-type powers to summon persons and compel evidence.",
  summary_ur: "سیکشن 8 ملازم کو محتسب یا انکوائری کمیٹی میں شکایت کا اختیار دیتا ہے۔ محتسب تین دن میں وجہ بتاؤ نوٹس جاری کرتا ہے، ملزم پانچ دن میں دفاع دیتا ہے، اور محتسب سزائیں دینے اور گواہ طلب کرنے کے اختیارات رکھتا ہے۔",
  summary_roman: "Section 8 mulazim ko Ombudsperson ya Inquiry Committee mein shikayat ka ikhtiyar deta hai. Ombudsperson teen din mein wajah batao notice jari karta hai, mulzim paanch din mein difa deta hai, aur Ombudsperson sazaen denay aur gawah talab karnay ke ikhtiyarat rakhta hai.",
  steps_en: ["Choose the forum: internal committee or Ombudsperson directly — internal route need not be exhausted first.", "File a written complaint with evidence; note the filing date.", "Respond to notices in time and attend hearings.", "Track the decision; note 30-day representation/appeal timelines and seek a lawyer if adverse."],
  steps_ur: ["فورم منتخب کریں: داخلی کمیٹی یا براہ راست محتسب۔", "ثبوت کے ساتھ تحریری شکایت دائر کریں؛ تاریخ لکھیں۔", "نوٹس کا وقت پر جواب دیں اور سماعت میں حاضر ہوں۔", "فیصلے کی پیروی کریں؛ 30 دن کی مدتیں لکھیں اور مخالف فیصلے پر وکیل سے مشورہ کریں۔"],
  steps_roman: ["Forum muntakhab karen: dakhli committee ya barah-e-raast Ombudsperson.", "Saboot ke saath tehreeri shikayat darj karen; tareekh likhen.", "Notice ka waqt par jawab den aur samaat mein hazir hon.", "Faislay ki pairavi karen; 30 din ki muddatain likhen aur mukhalif faislay par wakeel se mashwara karen."],
  documents_en: ["Written complaint", "Evidence file", "Witness details", "Employment proof"],
  documents_ur: ["تحریری شکایت", "ثبوت کی فائل", "گواہوں کی تفصیلات", "ملازمت کا ثبوت"],
  documents_roman: ["Tehreeri shikayat", "Saboot ki file", "Gawahon ki tafseelat", "Mulazmat ka saboot"],
  risk_flags: ["harassment", "high-risk-referral"],
  source_name: "Protection Against Harassment of Women at the Workplace Act, 2010 (Act IV of 2010), Punjab-adapted text", provision_label: "Section 8 (with Sections 7 and 10)", source_url: HARASS,
  version_date: "2010 (11 March 2010); Punjab adaptation (III of 2013)", verified_by: V, verification_status: "verified_source_checked"
},
{
  id: "harassment-04", topic: "harassment", act_name: "Constitution of the Islamic Republic of Pakistan", section_number: "Articles 14, 9 and 25",
  title: "Constitutional dignity, security and equality",
  keywords: ["constitution","dignity","equality","security","article","rights","haq","aurat","women"],
  summary_en: "Article 14 provides that the dignity of man and, subject to law, privacy of home shall be inviolable. Article 9 provides that no person shall be deprived of life or liberty save in accordance with law. Article 25 guarantees equality before law, bars discrimination on the basis of sex, and allows special provisions for women and children. The Harassment Act's preamble rests on the constitutional dignity right.",
  summary_ur: "آرٹیکل 14 انسانی وقار اور قانون کے تابع گھر کی پرائیویسی کو ناقابل تجاوز قرار دیتا ہے۔ آرٹیکل 9 کے تحت کسی کو قانون کے بغیر زندگی یا آزادی سے محروم نہیں کیا جا سکتا۔ آرٹیکل 25 مساوات کی ضمانت دیتا ہے، جنس کی بنیاد پر امتیاز روکتا ہے اور خواتین و بچوں کے لیے خصوصی انتظامات کی اجازت دیتا ہے۔",
  summary_roman: "Article 14 insani waqar aur qanoon ke tabay ghar ki privacy ko naqabil-e-tajawuz qarar deta hai. Article 9 ke tehat kisi ko qanoon ke baghair zindagi ya azadi se mehroom nahi kiya ja sakta. Article 25 musawat ki zamanat deta hai, jins ki bunyad par imtiaz rokta hai aur khawateen o bachon ke liye makhsoos intezamat ki ijazat deta hai.",
  steps_en: ["Use these articles to understand why harassment is unlawful, then use the Act's committee/Ombudsperson procedure.", "For threats to life/liberty, seek immediate police/lawyer help.", "Keep the same evidence file as for the Act complaint."],
  steps_ur: ["ان آرٹیکلز سے سمجھیں ہراسانی کیوں غیر قانونی ہے، پھر قانون کا شکایتی عمل اختیار کریں۔", "زندگی/آزادی کو خطرہ ہو تو فوراً پولیس/وکیل کی مدد لیں۔", "قانون کی شکایت والی ثبوت فائل محفوظ رکھیں۔"],
  steps_roman: ["In Articles se samjhen harasani kyun ghair qanooni hai, phir qanoon ka shikayati amal ikhtiyar karen.", "Zindagi/azadi ko khatra ho to foran police/wakeel ki madad len.", "Qanoon ki shikayat wali saboot file mehfooz rakhen."],
  documents_en: ["Incident notes and evidence", "Employment documents", "Complaint copies"],
  documents_ur: ["واقعات کے نوٹس اور ثبوت", "ملازمت کی دستاویزات", "شکایات کی نقول"],
  documents_roman: ["Waqiat ke notes aur saboot", "Mulazmat ki dastavezat", "Shikayat ki naqool"],
  risk_flags: ["harassment", "high-risk-referral"],
  source_name: "Constitution of the Islamic Republic of Pakistan — National Assembly of Pakistan", provision_label: "Article 14; Article 9; Article 25", source_url: CONST,
  version_date: "1973; as modified up to 31 May 2018 (National Assembly edition)", verified_by: V, verification_status: "verified_source_checked"
}
];

export const DISCLAIMERS: Record<Lang, string> = {
  en: "AdlAI provides legal information, not legal advice. AdlAI is not a lawyer and never promises an outcome. Laws change and facts differ — verify with a licensed lawyer or legal-aid service before acting.",
  ur: "عدل اے آئی قانونی معلومات فراہم کرتا ہے، قانونی مشورہ نہیں۔ عدل اے آئی وکیل نہیں اور کسی نتیجے کا وعدہ نہیں کرتا۔ قوانین بدل سکتے ہیں اور حقائق مختلف ہوتے ہیں — اقدام سے پہلے لائسنس یافتہ وکیل یا قانونی امداد سے تصدیق کریں۔",
  roman: "Maloomat hai, qanooni mashwara nahi. AdlAI wakeel nahi aur kisi natijay ka wada nahi karta. Qawaneen badal sakte hain aur haqaiq mukhtalif hotay hain — iqdam se pehle licensed wakeel ya qanooni imdad se tasdeeq karen."
};
export function summaryFor(e: CorpusEntry, lang: Lang) { return lang === "ur" ? e.summary_ur : lang === "roman" ? e.summary_roman : e.summary_en; }
export function stepsFor(e: CorpusEntry, lang: Lang) { return lang === "ur" ? e.steps_ur : lang === "roman" ? e.steps_roman : e.steps_en; }
export function docsFor(e: CorpusEntry, lang: Lang) { return lang === "ur" ? e.documents_ur : lang === "roman" ? e.documents_roman : e.documents_en; }
