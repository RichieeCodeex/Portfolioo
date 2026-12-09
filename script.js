const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');
const yearElement = document.querySelector("#current-year");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const contactForm = document.querySelector("#contact-form");

function setTheme(theme) {
  root.dataset.theme = theme;
  themeToggle.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme",
  );
  themeColor.content = theme === "dark" ? "#17191d" : "#f4f5f7";
}

const savedTheme = localStorage.getItem("portfolio-theme");
setTheme(savedTheme || (prefersDark.matches ? "dark" : "light"));

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  localStorage.setItem("portfolio-theme", nextTheme);
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get("name").toString().trim();
  const senderEmail = formData.get("email").toString().trim();
  const message = formData.get("message").toString().trim();
  const subject = `Portfolio message from ${name}`;
  const body = `Name: ${name}\nEmail: ${senderEmail}\n\n${message}`;
  const mailto = `mailto:Richiemula123@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  window.location.href = mailto;
});

yearElement.textContent = new Date().getFullYear();

const assistantWidget = document.querySelector(".assistant-widget");
const assistantPanel = document.querySelector(".assistant-panel");
const assistantLauncher = document.querySelector(".assistant-launcher");
const assistantClose = document.querySelector(".assistant-close");
const assistantInput = document.querySelector("#assistant-input");
const assistantMessages = document.querySelector(".assistant-messages");
const assistantForm = document.querySelector(".assistant-composer");
const assistantName = "Richie AI";

function answerAboutRichie(question) {
  const normalized = question.toLowerCase();

  if (/\b(contact|email|reach|message|gmail)\b/.test(normalized)) {
    return {
      text: "You can reach Richie by email at",
      email: "Richiemula123@gmail.com",
    };
  }

  if (/\b(stack|tech|technology|tools|apps|software)\b/.test(normalized)) {
    return {
      text: "Richie is building full-stack skills with React, PHP, Laravel, MySQL, Tailwind CSS, and Bootstrap. He uses Laravel Herd as a local PHP development environment. He also learns with Gemini, ChatGPT, Claude, and Cursor. This portfolio is built with HTML, CSS, and vanilla JavaScript.",
    };
  }

  if (/\b(bsit|student|school|degree|education|background|year|course)\b/.test(normalized)) {
    return {
      text: "Richie C. Mula is a third-year Bachelor of Science in Information Technology (BSIT) student. He is building his skills through learning, practice, and projects.",
    };
  }

  if (/\b(project|work|portfolio|built|build)\b/.test(normalized)) {
    return {
      text: "This portfolio presents Richie’s learning journey and interests. He is exploring web development, software systems, databases, and clean UI/UX design. Ask Richie for details about specific projects.",
    };
  }

  if (/\b(who|richie|about|tell me|introduce|him)\b/.test(normalized)) {
    return {
      text: "Richie C. Mula is a third-year BSIT student interested in web development, software systems, databases, and clean UI/UX design. He enjoys learning by exploring ideas, practicing, and building.",
    };
  }

  return {
    text: "I can help with Richie’s background, areas of interest, tools, projects, or contact details. Which would you like to know about?",
  };
}

function addAssistantMessage(text, kind, email) {
  const message = document.createElement("div");
  message.className = `assistant-message ${kind}`;

  if (kind === "assistant-reply") {
    const label = document.createElement("span");
    label.className = "message-label";
    label.textContent = assistantName;
    message.append(label);
  }

  const body = document.createElement("p");
  body.textContent = text;
  message.append(body);

  if (email) {
    const link = document.createElement("a");
    link.href = `mailto:${email}`;
    link.textContent = email;
    message.append(link);
  }

  assistantMessages.append(message);
  assistantMessages.scrollTop = assistantMessages.scrollHeight;
}

function setAssistantOpen(isOpen) {
  assistantWidget.classList.toggle("is-open", isOpen);
  assistantPanel.setAttribute("aria-hidden", String(!isOpen));
  assistantPanel.toggleAttribute("inert", !isOpen);
  assistantLauncher.setAttribute("aria-expanded", String(isOpen));
  assistantLauncher.setAttribute(
    "aria-label",
    isOpen ? `Close ${assistantName}` : `Open ${assistantName}`,
  );

  if (isOpen) {
    window.requestAnimationFrame(() => {
      if (assistantWidget.classList.contains("is-open")) {
        assistantInput.focus();
      }
    });
  } else {
    assistantLauncher.focus();
  }
}

function sendAssistantQuestion(question) {
  const trimmedQuestion = question.trim();
  if (!trimmedQuestion) return;

  addAssistantMessage(trimmedQuestion, "user-message");
  assistantInput.value = "";

  const result = answerAboutRichie(trimmedQuestion);
  const typing = document.createElement("div");
  typing.className = "assistant-message assistant-reply assistant-typing";
  typing.setAttribute("role", "status");
  typing.setAttribute("aria-label", `${assistantName} is replying`);

  const typingLabel = document.createElement("span");
  typingLabel.className = "message-label";
  typingLabel.textContent = assistantName;

  const dots = document.createElement("span");
  dots.className = "typing-dots";
  dots.setAttribute("aria-hidden", "true");
  dots.innerHTML = "<i></i><i></i><i></i>";
  typing.append(typingLabel, dots);
  assistantMessages.append(typing);
  assistantMessages.scrollTop = assistantMessages.scrollHeight;

  window.setTimeout(() => {
    typing.remove();
    addAssistantMessage(result.text, "assistant-reply", result.email);
  }, 420);
}

assistantLauncher.addEventListener("click", () => {
  setAssistantOpen(!assistantWidget.classList.contains("is-open"));
});
assistantClose.addEventListener("click", () => setAssistantOpen(false));

assistantForm.addEventListener("submit", (event) => {
  event.preventDefault();
  sendAssistantQuestion(assistantInput.value);
});

document.querySelectorAll(".assistant-quick-prompts button").forEach((button) => {
  button.addEventListener("click", () => sendAssistantQuestion(button.dataset.prompt));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && assistantWidget.classList.contains("is-open")) {
    setAssistantOpen(false);
  }
});

const revealElements = document.querySelectorAll("[data-reveal]");

if (reducedMotion.matches || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px",
    },
  );

  revealElements.forEach((element) => revealObserver.observe(element));
}
