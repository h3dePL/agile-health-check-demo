const sections = [
  {
    title: "Wartość dla klienta",
    questions: [
      "Wiem, kto jest odbiorcą pracy wykonywanej przez nasz Zespół.",
      "Rozumiem, jakie potrzeby lub problemy odbiorcy rozwiązujemy.",
      "Przed rozpoczęciem pracy wiemy, jaki efekt dla odbiorcy chcemy osiągnąć.",
      "Informacje zwrotne od odbiorców wpływają na decyzje o dalszej pracy.",
      "Sprawdzamy, czy dostarczone rozwiązania przynoszą oczekiwaną wartość."
    ]
  },
  {
    title: "Pytania otwarte",
    open: true,
    questions: [
      "Czy chcesz dodać coś od siebie?"
    ]
  }
];
const enSections = [
  {
    title: "Customer value",
    questions: [
      "I know who receives the work performed by our team.",
      "I understand what needs or problems of the customer we solve.",
      "Before starting work, we know what outcome for the customer we want to achieve.",
      "Feedback from customers influences decisions about further work.",
      "We check whether delivered solutions provide the expected value."
    ]
  },
  {
    title: "Open questions",
    open: true,
    questions: [
      "Would you like to add anything?"
    ]
  }
];
const demoSections = [
  sections[0],
  {
    title: "Marnotrawstwo",
    questions: [
      "Potrafimy wskazać działania, które niepotrzebnie wydłużają naszą pracę.",
      "Ograniczamy oczekiwanie na decyzje, akceptacje, informacje lub inne zespoły.",
      "Unikamy wykonywania pracy, której potrzeba lub wartość nie została potwierdzona.",
      "Ograniczamy poprawki wynikające z błędów lub niejasnych ustaleń.",
      "Upraszczamy zbędne spotkania, raporty i działania administracyjne."
    ]
  },
  { title: "Ludzie, współpraca i przywództwo", questions: [] },
  { title: "Pomiar i uczenie się", questions: [] }
];
const enDemoSections = [
  enSections[0],
  {
    title: "Waste",
    questions: [
      "We can identify activities that unnecessarily lengthen our work.",
      "We reduce waiting for decisions, approvals, information, or other teams.",
      "We avoid work whose need or value has not been confirmed.",
      "We reduce rework caused by defects or unclear agreements.",
      "We simplify unnecessary meetings, reports, and administrative activities."
    ]
  },
  { title: "People, collaboration, and leadership", questions: [] },
  { title: "Measurement and learning", questions: [] }
];
const answers = ["Zdecydowanie się nie zgadzam", "Raczej się nie zgadzam", "Raczej się zgadzam", "Zdecydowanie się zgadzam", "Nie wiem / nie dotyczy"];
const enAnswers = ["Strongly disagree", "Rather disagree", "Rather agree", "Strongly agree", "Don't know / not applicable"];
const polishToEnglish = new Map();
const englishToPolish = new Map();
const translatedSections = [...sections, ...demoSections.slice(1)];
const enTranslatedSections = [...enSections, ...enDemoSections.slice(1)];
translatedSections.forEach((section, sectionIndex) => {
  polishToEnglish.set(section.title, enTranslatedSections[sectionIndex].title);
  englishToPolish.set(enTranslatedSections[sectionIndex].title, section.title);
  if (section.description) {
    polishToEnglish.set(section.description, enTranslatedSections[sectionIndex].description);
    englishToPolish.set(enTranslatedSections[sectionIndex].description, section.description);
  }
  section.questions.forEach((question, questionIndex) => {
    const enQuestion = enTranslatedSections[sectionIndex].questions[questionIndex];
    polishToEnglish.set(question, enQuestion);
    englishToPolish.set(enQuestion, question);
  });
});
answers.forEach((answer, answerIndex) => {
  polishToEnglish.set(answer, enAnswers[answerIndex]);
  englishToPolish.set(enAnswers[answerIndex], answer);
});
[
  ["Postęp ankiety", "Survey progress"],
  ["Obszary", "Areas"],
  ["Zobacz podsumowanie", "View summary"],
  ["Wróć do ankiety", "Back to survey"],
  ["Brak odpowiedzi", "No response"],
  ["Zmień rolę", "Change role"],
  ["Wpisz odpowiedź (opcjonalnie)", "Enter an answer (optional)"],
  ["uczestników", "participants"],
  ["Product Ownerów", "Product Owners"],
  ["Developerów", "Developers"],
  ["Mocniejsze strony", "Strengths"],
  ["Warto przyjrzeć się bliżej", "Worth examining more closely"]
].forEach(([polish, english]) => {
  polishToEnglish.set(polish, english);
  englishToPolish.set(english, polish);
});
polishToEnglish.set("Nie wiem / nie dotyczy", "Don't know / not applicable");
englishToPolish.set("Don't know / not applicable", "Nie wiem / nie dotyczy");
polishToEnglish.set("pozytywnych odpowiedzi", "positive responses");
englishToPolish.set("positive responses", "pozytywnych odpowiedzi");

function setLanguage(language) {
  document.documentElement.lang = language;
  translateStaticContent(language);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  textNodes.forEach(node => {
    if (node.parentElement?.closest('[data-en]')) return;
    const translations = language === "en" ? polishToEnglish : englishToPolish;
    translations.forEach((translatedText, sourceText) => {
      if (node.textContent.includes(sourceText)) {
        node.textContent = node.textContent.replaceAll(sourceText, translatedText);
      }
    });
  });
  const roleInfo = document.querySelector("#selected-role");
  if (roleInfo) {
    const roleText = roleInfo.childNodes[0];
    if (roleText && roleText.nodeType === Node.TEXT_NODE) {
      roleText.textContent = roleText.textContent
        .replace(/^Twoja rola:/, "Your role:")
        .replace(/^Your role:/, language === "en" ? "Your role:" : "Twoja rola:");
    }
  }
  document.querySelectorAll("textarea").forEach(textarea => {
    textarea.placeholder = language === "en" ? "Enter an answer (optional)" : "Wpisz odpowiedź (opcjonalnie)";
  });
  const progressText = document.querySelector("#progress-text");
  if (progressText) {
    const count = document.querySelector("#survey").querySelectorAll('input[type="radio"]:checked').length;
    progressText.textContent = language === 'en' ? `${count} of ${total} responses` : `${count} z ${total} odpowiedzi`;
  }
  updateLanguageControls(language);
}
languageButtons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));
const selectedRole = new URLSearchParams(location.search).get("rola");
if (selectedRole) {
  const roleInfo = document.querySelector("#selected-role");
  roleInfo.append(document.createTextNode(document.documentElement.lang === "en" ? `Your role: ${selectedRole} · ` : `Twoja rola: ${selectedRole} · `));
  const changeRole = document.createElement("a");
  changeRole.href = "wybor-roli.html";
  changeRole.textContent = "Zmień rolę";
  roleInfo.append(changeRole);
  roleInfo.hidden = false;
}
const survey = document.querySelector("#survey");
const navigation = document.querySelector("#navigation");
const progress = document.querySelector("#progress");
const progressText = document.querySelector("#progress-text");
const total = sections.reduce((count, section) => count + (section.open ? 0 : section.questions.length), 0);
progress.max = total;

sections.forEach((section, sectionIndex) => {
  const id = section.open ? "obszar-9" : `obszar-${sectionIndex + 1}`;
  const link = document.createElement("a");
  link.href = `#${id}`;
  link.textContent = section.open ? "Pytanie otwarte" : section.title;
  link.dataset.en = section.open ? "Open question" : enSections[sectionIndex].title;
  navigation.append(link);

  const card = document.createElement("section");
  card.className = "section";
  card.id = id;
  if (!section.open) {
    const number = document.createElement("div");
    number.className = "section-number";
    number.textContent = `Obszar ${sectionIndex + 1}`;
    number.dataset.en = `Area ${sectionIndex + 1}`;
    card.append(number);
  }
  const heading = document.createElement("h2");
  heading.textContent = section.title;
  card.append(heading);
  if (section.description) {
    const description = document.createElement("p");
    description.className = "section-description";
    description.textContent = section.description;
    card.append(description);
  }
  section.questions.forEach((question, questionIndex) => {
    const fieldset = document.createElement("fieldset");
    const legend = document.createElement("legend");
    legend.textContent = `${questionIndex + 1}. ${question}`;
    fieldset.append(legend);
    const name = `question-${sectionIndex}-${questionIndex}`;
    if (section.open) {
      const textarea = document.createElement("textarea");
      textarea.name = name;
      textarea.setAttribute("aria-label", question);
      textarea.dataset.enAriaLabel = enSections[sectionIndex].questions[questionIndex];
      textarea.placeholder = "Wpisz odpowiedź (opcjonalnie)";
      fieldset.append(textarea);
    } else {
      const choices = document.createElement("div");
      choices.className = "choices";
      answers.forEach((answer, answerIndex) => {
        const label = document.createElement("label");
        label.className = "choice";
        const input = document.createElement("input");
        input.type = "radio";
        input.name = name;
        input.value = answerIndex + 1;
        const text = document.createElement("span");
        text.textContent = answer;
        label.append(input, text);
        choices.append(label);
      });
      fieldset.append(choices);
    }
    card.append(fieldset);
  });
  survey.insertBefore(card, document.querySelector("#finish"));
});

const finish = document.querySelector("#finish");
finish.hidden = false;
const demoBases = [
  [2, 5, 16, 24, 3], [7, 11, 19, 10, 3],
  [2, 4, 16, 25, 3], [8, 12, 17, 10, 3]
];
const demoResults = demoBases.map((base, sectionIndex) => {
  const questions = Array.from({ length: 5 }, (_, questionIndex) => {
    const change = questionIndex - 2;
    return [base[0] + change, base[1], base[2], base[3] - change, base[4]];
  });
  const counts = answers.map((_, index) => questions.reduce((sum, question) => sum + question[index], 0));
  const valid = counts.slice(0, 4).reduce((sum, count) => sum + count, 0);
  return { sectionIndex, title: demoSections[sectionIndex].title, questions, counts, percent: Math.round((counts[2] + counts[3]) / valid * 100) };
});
const previousDemoPercents = [78, 70, 81, 64];
const currentSurveyYear = 2026;
const previousSurveyYear = 2025;
const comparisonData = demoResults.map(result => {
  const previousPercent = previousDemoPercents[result.sectionIndex];
  return {
    ...result,
    previousPercent,
    relativeChange: Math.round((result.percent - previousPercent) / previousPercent * 100)
  };
});
const largestImprovement = Math.max(...comparisonData.map(result => result.relativeChange));
const largestDecline = Math.min(...comparisonData.map(result => result.relativeChange));

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function renderDemo() {
  const areaResults = document.querySelector("#area-results");
  const comparisonCards = document.querySelector("#comparison-results");
  const detailsResults = document.querySelector("#details-results");
  const sorted = [...demoResults].sort((a, b) => a.percent - b.percent);
  comparisonData.forEach(result => {
    const previousPercent = result.previousPercent;
    const relativeChange = result.relativeChange;
    const englishTitle = enDemoSections[result.sectionIndex].title;
    const card = element("article", undefined, "comparison-card");
    const heading = element("h3", result.title);
    heading.dataset.en = englishTitle;
    const header = element("div", undefined, "comparison-card__header");
    header.append(heading);
    if (relativeChange > 0 && relativeChange === largestImprovement) {
      const highlight = element("p", "Największy wzrost wyniku", "comparison-card__highlight");
      highlight.dataset.en = "Largest increase in score";
      header.append(highlight);
    } else if (relativeChange < 0 && relativeChange === largestDecline) {
      const highlight = element("p", "Największy spadek wyniku", "comparison-card__highlight");
      highlight.dataset.en = "Largest decrease in score";
      header.append(highlight);
    }
    const values = element("div", undefined, "comparison-card__values");
    const previous = element("div", undefined, "comparison-card__result");
    const previousLabel = element("span", `Poprzednia ankieta · ${previousSurveyYear}`, "comparison-card__label");
    previousLabel.dataset.en = `Previous survey · ${previousSurveyYear}`;
    previous.append(previousLabel, element("strong", `${previousPercent}%`, "comparison-card__value"));
    const current = element("div", undefined, "comparison-card__result comparison-card__result--current");
    const currentLabel = element("span", `Aktualna ankieta · ${currentSurveyYear}`, "comparison-card__label");
    currentLabel.dataset.en = `Current survey · ${currentSurveyYear}`;
    current.append(currentLabel, element("strong", `${result.percent}%`, "comparison-card__value comparison-card__value--current"));
    values.append(previous, current);
    const timeline = element("div", undefined, "comparison-card__timeline");
    timeline.setAttribute("aria-hidden", "true");
    timeline.append(element("span", undefined, "comparison-card__timeline-line"));
    const changeText = `${relativeChange > 0 ? "+" : ""}${relativeChange}%`;
    const change = element("p", `Zmiana względem poprzedniego wyniku: ${changeText}`, "comparison-card__change");
    change.dataset.en = `Change relative to the previous result: ${changeText}`;
    const totalResponses = result.counts.reduce((sum, count) => sum + count, 0);
    const unknownResponses = element("p", `Nie wiem / nie dotyczy: ${result.counts[4]} z ${totalResponses} odpowiedzi`, "result-note");
    unknownResponses.dataset.en = `Don't know / not applicable: ${result.counts[4]} of ${totalResponses} responses`;
    const row = element("div", undefined, "result-row");
    const areaLabel = element("span", result.title);
    areaLabel.dataset.en = englishTitle;
    const bar = element("div", undefined, "result-bar");
    bar.setAttribute("aria-hidden", "true");
    const fill = element("span");
    fill.style.width = `${result.percent}%`;
    bar.append(fill);
    row.append(areaLabel, bar, element("strong", `${result.percent}%`));
    areaResults.append(row, unknownResponses);
    card.append(header, values, timeline, change);
    comparisonCards.append(card);

    if (demoSections[result.sectionIndex].questions.length) {
      const details = element("details");
      details.append(element("summary", result.title));
      const breakdown = element("div", undefined, "breakdown");
      result.questions.forEach((counts, questionIndex) => {
        breakdown.append(element("p", demoSections[result.sectionIndex].questions[questionIndex]));
        const list = element("ul");
        counts.forEach((count, answerIndex) => list.append(element("li", `${answers[answerIndex]}: ${count} z 50`)));
        breakdown.append(list);
      });
      details.append(breakdown);
      detailsResults.append(details);
    }
  });
  [...sorted].reverse().slice(0, 2).forEach(result => {
    const item = element("li", `Co z praktyk w obszarze ${result.title} warto zachować lub przetestować w innym kontekście?`);
    item.dataset.en = `Which practices from ${enDemoSections[result.sectionIndex].title} should we keep or try in a different context?`;
    document.querySelector("#strengths").append(item);
  });
  sorted.slice(0, 2).forEach(result => {
    const area = result.title.toLocaleLowerCase("pl");
    const englishArea = enDemoSections[result.sectionIndex].title.toLocaleLowerCase("en");
    const item = element("li", `Co w naszym sposobie pracy lub otoczeniu wpływa na ${area}?`);
    item.dataset.en = `How do our ways of working and our environment affect ${englishArea}?`;
    document.querySelector("#opportunities").append(item);
  });
}
renderDemo();

function renderPersonal() {
  const personal = document.querySelector("#personal-results");
  personal.replaceChildren();
  sections.forEach((section, sectionIndex) => {
    const displayedSection = document.documentElement.lang === "en" ? enSections[sectionIndex] : section;
    const details = element("details");
    details.append(element("summary", displayedSection.title));
    section.questions.forEach((_, questionIndex) => {
      const name = `question-${sectionIndex}-${questionIndex}`;
      const input = section.open
        ? survey.elements.namedItem(name)
        : survey.querySelector(`input[name="${name}"]:checked`);
      const value = input && input.value.trim();
      const answer = value
        ? (section.open ? value : (document.documentElement.lang === "en" ? enAnswers[Number(value) - 1] : answers[Number(value) - 1]))
        : (document.documentElement.lang === "en" ? "No response" : "Brak odpowiedzi");
      details.append(element("p", displayedSection.questions[questionIndex], "personal-question"), element("p", answer, "personal-answer"));
    });
    personal.append(details);
  });
}

survey.addEventListener("change", () => {
  const count = survey.querySelectorAll('input[type="radio"]:checked').length;
  progress.value = count;
  progressText.textContent = document.documentElement.lang === "en" ? `${count} of ${total} responses` : `${count} z ${total} odpowiedzi`;
});
survey.addEventListener("submit", event => {
  event.preventDefault();
  renderPersonal();
  document.querySelector("#survey-view").hidden = true;
  document.querySelector("#results-view").hidden = false;
  window.scrollTo(0, 0);
  document.querySelector("#results-title").focus();
});
document.querySelector("#back-to-survey").addEventListener("click", () => {
  document.querySelector("#results-view").hidden = true;
  document.querySelector("#survey-view").hidden = false;
  finish.focus();
});
document.querySelector("#complete-survey").addEventListener("click", () => {
  survey.reset();
  progress.value = 0;
  progressText.textContent = document.documentElement.lang === "en" ? `0 of ${total} responses` : `0 z ${total} odpowiedzi`;
  document.querySelector("#personal-results").replaceChildren();
  document.querySelector("#results-view").hidden = true;
  document.querySelector("#survey-view").hidden = false;
  window.location.assign("zakonczenie.html");
});
try {
  const savedLanguage = localStorage.getItem("language");
  if (savedLanguage === "en" || savedLanguage === "pl") setLanguage(savedLanguage);
} catch (error) {
  console.warn("Unable to load language preference:", error);
}
