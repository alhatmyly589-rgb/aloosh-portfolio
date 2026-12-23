document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. سنة الموقع
    // =====================================

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // =====================================
    // 2. نظام اللغة العربية والإنجليزية
    // =====================================

    const languageToggle = document.getElementById("languageToggle");

    function setLanguage(language) {

        const selectedLanguage = language === "en" ? "en" : "ar";

        document.documentElement.lang = selectedLanguage;
        document.documentElement.dir =
            selectedLanguage === "ar" ? "rtl" : "ltr";

        document.body.classList.toggle(
            "english-mode",
            selectedLanguage === "en"
        );

        document.querySelectorAll("[data-ar][data-en]").forEach(function (element) {

            const translatedText = element.getAttribute(
                selectedLanguage === "ar" ? "data-ar" : "data-en"
            );

            if (translatedText !== null) {
                element.textContent = translatedText;
            }

        });

        document.querySelectorAll("[data-placeholder-ar][data-placeholder-en]")
            .forEach(function (element) {

                element.placeholder = element.getAttribute(
                    selectedLanguage === "ar"
                        ? "data-placeholder-ar"
                        : "data-placeholder-en"
                );

            });

        if (languageToggle) {
            languageToggle.textContent =
                selectedLanguage === "ar" ? "EN" : "AR";

            languageToggle.setAttribute(
                "aria-label",
                selectedLanguage === "ar"
                    ? "Switch to English"
                    : "التبديل إلى العربية"
            );
        }

        localStorage.setItem("aloosh_language", selectedLanguage);

        // تحديث رسالة المساعد الافتتاحية
        const welcomeMessage = document.querySelector(
            "#chatMessages .bot-message"
        );

        if (welcomeMessage) {
            welcomeMessage.textContent =
                selectedLanguage === "ar"
                    ? "أهلاً وسهلاً بك! 👋 أنا علوش، المساعد الشخصي لهذا الموقع. اسألني عن علي أو مهاراته أو مشاريعه."
                    : "Welcome! 👋 I'm Aloosh, the personal assistant of this website. Ask me about Ali, his skills, or projects.";
        }

    }

    const savedLanguage = localStorage.getItem("aloosh_language") || "ar";

    setLanguage(savedLanguage);

    if (languageToggle) {
        languageToggle.addEventListener("click", function () {

            const currentLanguage = document.documentElement.lang;

            setLanguage(currentLanguage === "ar" ? "en" : "ar");

        });
    }


    // =====================================
    // 3. القائمة الرئيسية للجوال
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const nav = document.getElementById("nav");

    if (menuToggle && nav) {

        menuToggle.addEventListener("click", function () {

            const isOpen = nav.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-bars", !isOpen);
                icon.classList.toggle("fa-xmark", isOpen);
            }

        });

        nav.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                nav.classList.remove("open");

                menuToggle.setAttribute("aria-expanded", "false");

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

            });

        });

    }


    // =====================================
    // 4. مساعد الموقع علوش
    // =====================================

    const aiLauncher = document.getElementById("aiLauncher");
    const chatWidget = document.getElementById("chatWidget");
    const closeChat = document.getElementById("closeChat");

    const chatMessages = document.getElementById("chatMessages");
    const chatForm = document.getElementById("chatForm");
    const chatInput = document.getElementById("chatInput");


    if (aiLauncher && chatWidget) {

        aiLauncher.addEventListener("click", function () {

            chatWidget.classList.toggle("open");

            if (chatWidget.classList.contains("open") && chatInput) {
                setTimeout(function () {
                    chatInput.focus();
                }, 200);
            }

        });

    }


    if (closeChat && chatWidget) {

        closeChat.addEventListener("click", function () {
            chatWidget.classList.remove("open");
        });

    }


    // =====================================
    // 5. إضافة الرسائل
    // =====================================

    function addMessage(message, type) {

        if (!chatMessages) return;

        const messageElement = document.createElement("div");

        messageElement.classList.add(
            type === "user" ? "user-message" : "bot-message"
        );

        messageElement.textContent = message;

        chatMessages.appendChild(messageElement);

        chatMessages.scrollTop = chatMessages.scrollHeight;

    }


    // =====================================
    // 6. ردود علوش بالعربية والإنجليزية
    // =====================================

    function getAlooshResponse(question) {

        const q = question.toLowerCase().trim();

        const isEnglish = document.documentElement.lang === "en";


        // التعريف بعلي
        if (
            q.includes("من هو علي") ||
            q.includes("عرف علي") ||
            q.includes("من صاحب الموقع") ||
            q.includes("من انت") ||
            q.includes("who is ali") ||
            q.includes("about ali")
        ) {

            return isEnglish
                ? "Ali Alhatmi is a Cybersecurity student from Aden, Yemen. He is interested in networking, cybersecurity, and technology, and continues to develop his skills through learning and practical projects."
                : "أنا علوش، مساعد الموقع الشخصي لعلي الحاتمي. علي طالب أمن سيبراني من عدن، مهتم بالشبكات والأمن السيبراني والتقنية، ويعمل على تطوير مهاراته ومشاريعه باستمرار.";

        }


        // المهارات
        if (
            q.includes("مهارات") ||
            q.includes("خبرات") ||
            q.includes("ماذا يعرف") ||
            q.includes("يتعلم") ||
            q.includes("skills") ||
            q.includes("what can")
        ) {

            return isEnglish
                ? "Ali is interested in networking, cybersecurity, Linux and Kali Linux. He is also learning Python, C++, Java, C#, Oracle, and MySQL, while continuing to improve his practical skills."
                : "يهتم علي بمجالات الشبكات والأمن السيبراني، وأنظمة Linux وKali Linux، ولديه اهتمام بلغات Python وC++ وJava وC#، وقواعد بيانات Oracle وMySQL. ويواصل تطوير مهاراته العملية.";

        }


        // المشاريع
        if (
            q.includes("مشاريع") ||
            q.includes("مشروع") ||
            q.includes("اعمال") ||
            q.includes("أعمال") ||
            q.includes("projects") ||
            q.includes("project")
        ) {

            return isEnglish
                ? "Ali is working on educational projects including Nmap Learning Lab for learning network scanning, Wireshark Learning Lab for network traffic analysis, and this personal portfolio website."
                : "من أبرز المشاريع التعليمية التي يعمل عليها علي: Nmap Learning Lab لتعلم فحص الشبكات، وWireshark Learning Lab لتحليل حركة الشبكة، بالإضافة إلى هذا الموقع الشخصي.";

        }


        // التواصل
        if (
            q.includes("تواصل") ||
            q.includes("اتصل") ||
            q.includes("رقم") ||
            q.includes("واتساب") ||
            q.includes("انستقرام") ||
            q.includes("بريد") ||
            q.includes("contact") ||
            q.includes("email") ||
            q.includes("whatsapp")
        ) {

            return isEnglish
                ? "You can contact Ali through WhatsApp: 779624136, email: alhatmyly589@gmail.com, Instagram: @txi.txj, or GitHub: alhatmyly589-rgb."
                : "يمكنك التواصل مع علي عبر واتساب: 779624136، أو البريد الإلكتروني: alhatmyly589@gmail.com، أو إنستقرام: @txi.txj. ويمكنك أيضاً زيارة حسابه على GitHub باسم alhatmyly589-rgb.";

        }


        // الدراسة
        if (
            q.includes("يدرس") ||
            q.includes("تخصص") ||
            q.includes("جامعة") ||
            q.includes("دراسة") ||
            q.includes("study") ||
            q.includes("major") ||
            q.includes("university")
        ) {

            return isEnglish
                ? "Ali studies Cybersecurity and is interested in networking, system protection, and understanding digital threats."
                : "علي يدرس تخصص الأمن السيبراني، ويهتم بتطوير معرفته في الشبكات وحماية الأنظمة وتحليل التهديدات الرقمية.";

        }


        // المدينة
        if (
            q.includes("أين") ||
            q.includes("وين") ||
            q.includes("مكان") ||
            q.includes("مدينة") ||
            q.includes("where") ||
            q.includes("location")
        ) {

            return isEnglish
                ? "Ali is from Aden, Yemen."
                : "علي من عدن، اليمن.";

        }


        // الشهادات
        if (
            q.includes("شهادات") ||
            q.includes("شهادة") ||
            q.includes("دورات") ||
            q.includes("دورة") ||
            q.includes("certificates") ||
            q.includes("courses")
        ) {

            return isEnglish
                ? "Ali has mentioned an English Language Diploma, ICDL, and networking training in CCNA and CCNP."
                : "من الدورات والمؤهلات التي ذكرها علي: دبلوم اللغة الإنجليزية، ICDL، ودورات تدريبية في CCNA وCCNP.";

        }


        // تحية
        if (
            q.includes("مرحبا") ||
            q.includes("السلام") ||
            q.includes("هلا") ||
            q.includes("اهلا") ||
            q.includes("أهلا") ||
            q.includes("hello") ||
            q.includes("hi")
        ) {

            return isEnglish
                ? "Hello and welcome! I'm Aloosh, the website assistant. Ask me about Ali, his skills, projects, or contact details."
                : "يا هلا وسهلاً بك! أنا علوش، مساعد الموقع. اسألني عن علي أو مهاراته أو مشاريعه أو طرق التواصل معه.";

        }


        // شكر
        if (
            q.includes("شكرا") ||
            q.includes("مشكور") ||
            q.includes("يعطيك العافية") ||
            q.includes("thank")
        ) {

            return isEnglish
                ? "You're welcome! I'm happy to help. Feel free to ask me anything about Ali."
                : "العفو! سعيد بمساعدتك، وإذا احتجت أي معلومة عن علي أنا موجود.";

        }


        // الرد الافتراضي
        return isEnglish
            ? "I can help you learn more about Ali Alhatmi, his studies, skills, projects, courses, and contact information."
            : "سؤالك جميل! أستطيع مساعدتك في معرفة معلومات عن علي الحاتمي، تخصصه، مهاراته، مشاريعه، شهاداته وطرق التواصل معه.";

    }


    // =====================================
    // 7. إرسال الرسائل
    // =====================================

    function sendMessage(message) {

        const cleanMessage = message.trim();

        if (!cleanMessage) return;

        addMessage(cleanMessage, "user");

        const response = getAlooshResponse(cleanMessage);

        setTimeout(function () {
            addMessage(response, "bot");
        }, 450);

    }


    if (chatForm && chatInput) {

        chatForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const message = chatInput.value;

            if (!message.trim()) return;

            sendMessage(message);

            chatInput.value = "";
            chatInput.focus();

        });

    }


    // =====================================
    // 8. الأسئلة السريعة
    // =====================================

    const quickQuestions = document.querySelectorAll("[data-question]");

    quickQuestions.forEach(function (button) {

        button.addEventListener("click", function () {

            const question = button.getAttribute("data-question");

            if (question) {
                sendMessage(question);
            }

        });

    });


    // =====================================
    // 9. إغلاق القائمة عند الضغط خارجها
    // =====================================

    document.addEventListener("click", function (event) {

        if (!nav || !menuToggle) return;

        const clickedInsideNav = nav.contains(event.target);
        const clickedMenuButton = menuToggle.contains(event.target);

        if (
            nav.classList.contains("open") &&
            !clickedInsideNav &&
            !clickedMenuButton
        ) {

            nav.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

        }

    });


    // =====================================
    // 10. التمرير السلس للأقسام
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // =====================================
    // 11. معرض الصور: إظهار الألوان
    // =====================================

    const galleryItems = document.querySelectorAll(".gallery-item");

    galleryItems.forEach(function (item) {

        item.addEventListener("click", function () {

            const wasActive = item.classList.contains("is-color");

            galleryItems.forEach(function (otherItem) {
                otherItem.classList.remove("is-color");
            });

            if (!wasActive) {
                item.classList.add("is-color");
            } else {
                openGalleryLightbox(item.querySelector("img"));
            }

        });

    });


    // =====================================
    // 12. تكبير صورة المعرض
    // =====================================

    const galleryLightbox = document.getElementById("galleryLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const closeGalleryLightbox = document.getElementById("closeGalleryLightbox");

    function openGalleryLightbox(image) {

        if (!image || !galleryLightbox || !lightboxImage) return;

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        galleryLightbox.classList.add("open");
        galleryLightbox.setAttribute("aria-hidden", "false");

    }

    function closeLightbox() {

        if (!galleryLightbox) return;

        galleryLightbox.classList.remove("open");
        galleryLightbox.setAttribute("aria-hidden", "true");

        if (lightboxImage) {
            lightboxImage.src = "";
        }

    }

    if (closeGalleryLightbox) {
        closeGalleryLightbox.addEventListener("click", closeLightbox);
    }

    if (galleryLightbox) {

        galleryLightbox.addEventListener("click", function (event) {

            if (event.target === galleryLightbox) {
                closeLightbox();
            }

        });

    }


    // =====================================
    // 13. تفاصيل المشاريع
    // =====================================

    const projectModal = document.getElementById("projectModal");
    const closeProjectModal = document.getElementById("closeProjectModal");
    const projectModalTitle = document.getElementById("projectModalTitle");
    const projectModalDescription = document.getElementById("projectModalDescription");
    const projectModalLabel = document.getElementById("projectModalLabel");

    const projectDetails = {

        nmap: {
            titleAr: "Nmap Learning Lab",
            titleEn: "Nmap Learning Lab",
            descriptionAr: "مشروع تعليمي يهدف إلى شرح أداة Nmap من الأساسيات إلى التطبيق العملي. يتضمن دروساً لفهم فحص الشبكات واكتشاف الأجهزة والخدمات، مع أمثلة وتمارين تعليمية. المشروع قيد التطوير.",
            descriptionEn: "An educational project designed to explain Nmap from fundamentals to practical use. It includes lessons on network scanning, host discovery, and service detection, with examples and learning exercises. The project is under development."
        },

        wireshark: {
            titleAr: "Wireshark Learning Lab",
            titleEn: "Wireshark Learning Lab",
            descriptionAr: "مشروع تعليمي للتعرف على تحليل حركة مرور الشبكة وفهم الحزم والبروتوكولات باستخدام Wireshark، من خلال دروس وتطبيقات عملية تساعد على بناء الفهم خطوة بخطوة.",
            descriptionEn: "An educational project for learning network traffic analysis and understanding packets and protocols using Wireshark, through lessons and practical exercises."
        },

        portfolio: {
            titleAr: "الموقع الشخصي — ALOOSH",
            titleEn: "Personal Portfolio — ALOOSH",
            descriptionAr: "موقع شخصي لعرض المعلومات التعليمية والمهارات والمشاريع وطرق التواصل، مع واجهة تدعم العربية والإنجليزية.",
            descriptionEn: "A personal website showcasing education, skills, projects, and contact details, with an interface supporting both Arabic and English."
        }

    };


    document.querySelectorAll(".project-details-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            const projectKey = button.getAttribute("data-project");
            const project = projectDetails[projectKey];

            if (!project || !projectModal) return;

            const isEnglish = document.documentElement.lang === "en";

            projectModalTitle.textContent =
                isEnglish ? project.titleEn : project.titleAr;

            projectModalDescription.textContent =
                isEnglish ? project.descriptionEn : project.descriptionAr;

            projectModalLabel.textContent =
                isEnglish ? "PROJECT DETAILS" : "تفاصيل المشروع";

            projectModal.classList.add("open");
            projectModal.setAttribute("aria-hidden", "false");

        });

    });


    function closeProjectDetails() {

        if (!projectModal) return;

        projectModal.classList.remove("open");
        projectModal.setAttribute("aria-hidden", "true");

    }

    if (closeProjectModal) {
        closeProjectModal.addEventListener("click", closeProjectDetails);
    }

    if (projectModal) {

        projectModal.addEventListener("click", function (event) {

            if (event.target === projectModal) {
                closeProjectDetails();
            }

        });

    }


    // =====================================
    // 14. إغلاق النوافذ بزر Escape
    // =====================================

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeLightbox();
            closeProjectDetails();
        }

    });


    console.log("Aloosh Portfolio: Website loaded successfully.");

});