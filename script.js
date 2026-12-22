
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
  });
});

document.getElementById("year").textContent =
  new Date().getFullYear();

// ALOOSH AI - Portfolio demo assistant
const aiLauncher = document.getElementById("aiLauncher");
const chatWidget = document.getElementById("chatWidget");
const closeChat = document.getElementById("closeChat");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

aiLauncher.addEventListener("click", () => {
  chatWidget.classList.add("open");
  chatInput.focus();
});

closeChat.addEventListener("click", () => {
  chatWidget.classList.remove("open");
});

const answers = [
  {
    keywords: ["skill", "مهارات"],
    answer: "Aloosh is developing skills in networking, cybersecurity, Kali Linux, Nmap, Wireshark, Python, C++, Java, C# and databases."
  },
  {
    keywords: ["project", "projects", "مشاريع"],
    answer: "Aloosh is working on cybersecurity learning platforms, including Nmap Lab and Wireshark Lab, alongside his personal portfolio."
  },
  {
    keywords: ["study", "university", "major", "دراسة", "جامعة"],
    answer: "Aloosh studies Cybersecurity at the University of Science and Technology."
  },
  {
    keywords: ["contact", "email", "تواصل"],
    answer: "You can reach Aloosh through the contact section of this portfolio."
  },
  {
    keywords: ["certificate", "certifications", "شهادات"],
    answer: "His learning background includes English language studies, ICDL and networking training."
  },
  {
    keywords: ["hello", "hi", "hey", "مرحبا", "هلا"],
    answer: "Hello! 👋 Welcome to Aloosh's portfolio. What would you like to know?"
  },
  {
    keywords: ["who", "about", "من هو"],
    answer: "Aloosh is a cybersecurity student passionate about networks, technology and continuous learning."
  }
];

function addMessage(message, type) {
  const div = document.createElement("div");
  div.className = type === "user" ? "user-message" : "bot-message";
  div.textContent = message;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getAnswer(question) {
  const text = question.toLowerCase();

  const result = answers.find(item =>
    item.keywords.some(word => text.includes(word))
  );

  return result
    ? result.answer
    : "Thanks for your question! You can explore the About, Skills, Projects and Contact sections to learn more about Aloosh. 😊";
}

function sendMessage(question) {
  const cleaned = question.trim();
  if (!cleaned) return;

  addMessage(cleaned, "user");
  chatInput.value = "";

  setTimeout(() => {
    addMessage(getAnswer(cleaned), "bot");
  }, 450);
}

chatForm.addEventListener("submit", event => {
  event.preventDefault();
  sendMessage(chatInput.value);
});

document.querySelectorAll(".quick-questions button").forEach(button => {
  button.addEventListener("click", () => {
    sendMessage(button.dataset.question);
  });
});
 