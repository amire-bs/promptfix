const translations = {
  ar: {
    eyebrow: "مساحة صغيرة لأفكار أوضح",
    title: "من فكرة سريعة إلى <span class=\"accent\">برومبت مرتب</span>",
    intro: "اكتب طلبك وأضف التفاصيل المهمة. PromptFix يرتبها في صيغة واضحة تقدر تنسخها وتستخدمها.",
    step: "الخطوة ١", detailsTitle: "اشرح المطلوب", sample: "جرّب مثالًا",
    quickStart: "أو ابدأ بقالب جاهز", presetProgramming: "برمجة", presetGame: "فكرة لعبة", presetLearning: "تعلّم",
    taskLabel: "وش تبغى من الذكاء الاصطناعي؟ <span class=\"required\">*</span>",
    taskPlaceholder: "مثلًا: اقترح فكرة لعبة ألغاز بسيطة أقدر أبرمجها بنفسي",
    taskHint: "اكتبها بطريقتك، حتى لو كانت مختصرة.",
    contextLabel: "معلومات تساعد (اختياري)", contextPlaceholder: "المستوى، الأدوات المتاحة، أو أي خلفية مهمة",
    constraintsLabel: "شروط أو أشياء أتجنبها (اختياري)", constraintsPlaceholder: "مثلًا: بدون مكتبات خارجية، وبشرح بسيط",
    audienceLabel: "لمن النتيجة؟ (اختياري)", audiencePlaceholder: "مثلًا: مبتدئ في البرمجة",
    formatLabel: "شكل الإجابة", formatClear: "الأوضح للمهمة", formatSteps: "خطوات مرقمة", formatBullets: "نقاط مختصرة", formatTable: "جدول", formatCode: "كود مع شرح",
    build: "رتّب البرومبت", reset: "مسح", step2: "الخطوة ٢", resultTitle: "برومبتك المرتب", localBadge: "محلي",
    placeholder: "اكتب فكرتك واضغط «رتّب البرومبت» عشان تظهر النتيجة هنا.",
    qualityNote: "أضف سياقًا وشروطًا لتحصل على نتيجة أدق.", copy: "نسخ",
    privacy: "نصك يبقى في هذا المتصفح. الأداة ترتب المعلومات بقالب ولا تتصل بخدمة ذكاء اصطناعي.",
    footer: "PromptFix · مشروع مفتوح المصدر قابل للتطوير",
    formatNames: { clear: "التنسيق الأنسب للمهمة", steps: "خطوات مرقمة وواضحة", bullets: "نقاط مختصرة", table: "جدول منظم", code: "كود مع شرح موجز" },
    prompt: { role: "أنت مساعد دقيق. نفّذ المطلوب اعتمادًا على المعلومات التالية، ونظّم الإجابة بالشكل المحدد.", task: "المهمة", context: "السياق", constraints: "الشروط", audience: "الجمهور", format: "شكل الإجابة", ending: "إذا كانت هناك معلومة أساسية ناقصة، اسألني سؤالًا واحدًا واضحًا قبل أن تبدأ. لا تخترع معلومات؛ وضّح ما لا تعرفه." },
    needTask: "اكتب المهمة أولًا عشان أرتبها لك.", generated: "صار برومبتك جاهزًا للنسخ.", copied: "تم نسخ البرومبت.", copyFail: "حدّد النص وانسخه يدويًا من هنا.", resetDone: "تم مسح الحقول.", sampleLoaded: "تم تحميل المثال.", presetLoaded: "تم تحميل القالب؛ عدّل النص ليناسب فكرتك.", qualityFull: "أضفت المهمة والتفاصيل الأساسية.", qualitySome: "أضف سياقًا أو شروطًا إذا كانت مهمة لطلبك.",
    presets: {
      programming: { task: "ساعدني على بناء ميزة برمجية خطوة بخطوة.", context: "أستخدم [لغة البرمجة أو الأداة]، ومستواي [مبتدئ/متوسط/متقدم].", constraints: "اشرح كل خطوة، واذكر الملفات التي يجب تعديلها. لا تفترض معلومات غير مذكورة.", audience: "مطور مبتدئ", format: "steps" },
      game: { task: "اقترح وصمّم فكرة لعبة صغيرة أقدر أبرمج نموذجًا أوليًا لها.", context: "أحب ألعاب [النوع المفضل] وأستخدم [محرك الألعاب أو لغة البرمجة].", constraints: "خلّ النطاق مناسبًا لمشروع فردي، ووضّح آلية اللعب الأساسية.", audience: "مطور ألعاب مبتدئ", format: "steps" },
      learning: { task: "علّمني مفهومًا تقنيًا عبر مثال عملي صغير مرتبط بالألعاب.", context: "المفهوم: [اكتب المفهوم هنا]. مستواي: [مبتدئ/متوسط].", constraints: "قسّم الشرح إلى خطوات، ثم أعطني تمرينًا صغيرًا بدون حل مباشر.", audience: "متعلم مبتدئ", format: "steps" }
    },
    sampleTask: "ساعدني أتعلم أساسيات JavaScript عن طريق مشروع صغير مرتبط بالألعاب.", sampleContext: "أنا مبتدئ وأقدر أخصص 30 دقيقة يوميًا. أستخدم المتصفح وVS Code.", sampleConstraints: "ابدأ بأشياء بسيطة، واشرح المصطلحات قبل استخدامها. لا تعطيني المشروع كاملًا دفعة واحدة.", sampleAudience: "مبتدئ تمامًا في البرمجة", count: "من"
  },
  en: {
    eyebrow: "A small space for clearer ideas",
    title: "Turn a quick idea into a <span class=\"accent\">clear prompt</span>",
    intro: "Write your request and add the details that matter. PromptFix organizes them into a clear prompt you can copy and use.",
    step: "STEP 1", detailsTitle: "Describe the task", sample: "Try an example",
    quickStart: "Or start with a template", presetProgramming: "Coding", presetGame: "Game idea", presetLearning: "Learning",
    taskLabel: "What do you want the AI to do? <span class=\"required\">*</span>",
    taskPlaceholder: "For example: Suggest a simple puzzle game idea I can build myself",
    taskHint: "Write it in your own words, even if it is brief.",
    contextLabel: "Helpful context (optional)", contextPlaceholder: "Your skill level, available tools, or background",
    constraintsLabel: "Requirements or things to avoid (optional)", constraintsPlaceholder: "For example: No external libraries, with a simple explanation",
    audienceLabel: "Who is the result for? (optional)", audiencePlaceholder: "For example: A beginner programmer",
    formatLabel: "Answer format", formatClear: "Best fit for the task", formatSteps: "Numbered steps", formatBullets: "Short bullet points", formatTable: "Table", formatCode: "Code with explanation",
    build: "Organize prompt", reset: "Clear", step2: "STEP 2", resultTitle: "Your organized prompt", localBadge: "LOCAL",
    placeholder: "Write your idea and select “Organize prompt” to see the result here.",
    qualityNote: "Add context and requirements for a more precise result.", copy: "Copy",
    privacy: "Your text stays in this browser. This tool organizes it with a template and does not connect to an AI service.",
    footer: "PromptFix · An open source project to build on",
    formatNames: { clear: "The format best suited to the task", steps: "Clear numbered steps", bullets: "Short bullet points", table: "An organized table", code: "Code with a brief explanation" },
    prompt: { role: "You are a careful assistant. Complete the task using the information below and organize the answer in the requested format.", task: "Task", context: "Context", constraints: "Requirements", audience: "Audience", format: "Answer format", ending: "If essential information is missing, ask one clear question before starting. Do not invent facts; say what you are unsure about." },
    needTask: "Enter a task first so I can organize it.", generated: "Your prompt is ready to copy.", copied: "Prompt copied.", copyFail: "Select the text and copy it manually.", resetDone: "Fields cleared.", sampleLoaded: "Example loaded.", presetLoaded: "Template loaded. Edit it to fit your idea.", qualityFull: "Task and key details are included.", qualitySome: "Add context or requirements if they matter to your request.",
    presets: {
      programming: { task: "Help me build a software feature step by step.", context: "I am using [programming language or tool], and my skill level is [beginner/intermediate/advanced].", constraints: "Explain each step and name the files to change. Do not assume details I have not provided.", audience: "A beginner developer", format: "steps" },
      game: { task: "Suggest and design a small game idea that I can build as a prototype.", context: "I like [favorite game genre] and use [game engine or programming language].", constraints: "Keep the scope suitable for a solo project and explain the core gameplay loop.", audience: "A beginner game developer", format: "steps" },
      learning: { task: "Teach me a technical concept through a small hands-on example related to games.", context: "Concept: [enter the concept]. My level: [beginner/intermediate].", constraints: "Break the explanation into steps, then give me a small exercise without its solution.", audience: "A beginner learner", format: "steps" }
    },
    sampleTask: "Help me learn JavaScript basics through a small game-related project.", sampleContext: "I am a beginner and can spend 30 minutes a day. I use a browser and VS Code.", sampleConstraints: "Start simple and explain terms before using them. Do not give me the entire project all at once.", sampleAudience: "A complete programming beginner", count: "of"
  }
};

const $ = (selector) => document.querySelector(selector);
const fields = { task: $("#task"), context: $("#context"), constraints: $("#constraints"), audience: $("#audience"), format: $("#format") };
let language = "ar";

function setLanguage(nextLanguage) {
  language = nextLanguage;
  const t = translations[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.title = language === "ar" ? "PromptFix — رتّب فكرتك" : "PromptFix — organize your idea";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = t[element.dataset.i18n];
    if (value !== undefined) element.innerHTML = value;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t[element.dataset.i18nPlaceholder];
  });
  document.querySelectorAll("#format option").forEach((option) => {
    option.textContent = t[option.dataset.i18n];
  });
  $("#language-toggle").textContent = language === "ar" ? "English" : "العربية";
  $("#language-toggle").setAttribute("aria-label", language === "ar" ? "Switch to English" : "التبديل إلى العربية");
  updateCount();
  if (!$("#result").hidden) buildPrompt(false);
}

function updateCount() {
  const used = fields.task.value.length;
  const separator = language === "ar" ? " من " : " / ";
  $("#task-count").textContent = language === "ar" ? `${used}${separator}3000` : `${used}${separator}3000`;
}

function buildPrompt(showErrors = true) {
  const t = translations[language];
  const task = fields.task.value.trim();
  if (!task) {
    if (showErrors) showToast(t.needTask);
    fields.task.focus();
    return;
  }
  const sections = [t.prompt.role, "", `${t.prompt.task}: ${task}`];
  if (fields.context.value.trim()) sections.push(`${t.prompt.context}: ${fields.context.value.trim()}`);
  if (fields.constraints.value.trim()) sections.push(`${t.prompt.constraints}: ${fields.constraints.value.trim()}`);
  if (fields.audience.value.trim()) sections.push(`${t.prompt.audience}: ${fields.audience.value.trim()}`);
  sections.push(`${t.prompt.format}: ${t.formatNames[fields.format.value]}`, "", t.prompt.ending);
  $("#result").textContent = sections.join("\n");
  $("#result").hidden = false;
  $("#result-placeholder").hidden = true;
  $("#copy-button").disabled = false;
  const hasDetails = fields.context.value.trim() || fields.constraints.value.trim() || fields.audience.value.trim();
  $("#quality-note").textContent = hasDetails ? t.qualityFull : t.qualitySome;
  if (showErrors) showToast(t.generated);
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("visible"), 2200);
}

async function copyResult() {
  const text = $("#result").textContent;
  try {
    await navigator.clipboard.writeText(text);
    showToast(translations[language].copied);
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("#result"));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    showToast(translations[language].copyFail);
  }
}

$("#language-toggle").addEventListener("click", () => setLanguage(language === "ar" ? "en" : "ar"));
$("#build-button").addEventListener("click", () => buildPrompt());
$("#copy-button").addEventListener("click", copyResult);
fields.task.addEventListener("input", updateCount);
$("#sample-button").addEventListener("click", () => {
  const t = translations[language];
  fields.task.value = t.sampleTask;
  fields.context.value = t.sampleContext;
  fields.constraints.value = t.sampleConstraints;
  fields.audience.value = t.sampleAudience;
  fields.format.value = "steps";
  updateCount();
  buildPrompt(false);
  showToast(t.sampleLoaded);
});
document.querySelectorAll("[data-preset]").forEach((button) => {
  button.addEventListener("click", () => {
    const preset = translations[language].presets[button.dataset.preset];
    fields.task.value = preset.task;
    fields.context.value = preset.context;
    fields.constraints.value = preset.constraints;
    fields.audience.value = preset.audience;
    fields.format.value = preset.format;
    updateCount();
    fields.task.focus();
    showToast(translations[language].presetLoaded);
  });
});
$("#reset-button").addEventListener("click", () => {
  Object.values(fields).forEach((field) => field.tagName === "SELECT" ? field.selectedIndex = 0 : field.value = "");
  $("#result").hidden = true;
  $("#result").textContent = "";
  $("#result-placeholder").hidden = false;
  $("#copy-button").disabled = true;
  $("#quality-note").textContent = translations[language].qualityNote;
  updateCount();
  showToast(translations[language].resetDone);
});

setLanguage("ar");
