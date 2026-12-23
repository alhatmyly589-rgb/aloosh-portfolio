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

    function updateTranslatedText(language) {

        document.querySelectorAll("[data-ar][data-en]").forEach(function (element) {

            const translatedText = element.getAttribute(
                language === "ar" ? "data-ar" : "data-en"
            );

            if (translatedText === null) return;

            const hasElementChildren = Array.from(element.children).length > 0;

            if (!hasElementChildren) {
                element.textContent = translatedText;
                return;
            }

            const textNodes = [];

            const walker = document.createTreeWalker(
                element,
                NodeFilter.SHOW_TEXT,
                {
                    acceptNode: function (node) {
                        return node.nodeValue.trim()
                            ? NodeFilter.FILTER_ACCEPT
                            : NodeFilter.FILTER_REJECT;
                    }
                }
            );

            while (walker.nextNode()) {
                textNodes.push(walker.currentNode);
            }

            if (textNodes.length > 0) {
                textNodes[0].nodeValue = " " + translatedText + " ";

                textNodes.slice(1).forEach(function (node) {
                    node.nodeValue = "";
                });
            }
        });
    }


    function setLanguage(language) {

        const selectedLanguage = language === "en" ? "en" : "ar";

        document.documentElement.lang = selectedLanguage;

        document.documentElement.dir =
            selectedLanguage === "ar" ? "rtl" : "ltr";

        document.body.classList.toggle(
            "english-mode",
            selectedLanguage === "en"
        );

        updateTranslatedText(selectedLanguage);

        document.querySelectorAll(
            "[data-placeholder-ar][data-placeholder-en]"
        ).forEach(function (element) {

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
                ? "Ali Alhatmi is a Cybersecurity student at the University of Science and Technology. He is from Aden, Yemen, and is interested in networking, cybersecurity, and technology. He continues to develop his skills through learning and practical projects."
                : "أنا علوش، مساعد الموقع الشخصي لعلي الحاتمي. علي طالب أمن سيبراني في جامعة العلوم والتكنولوجيا من عدن، مهتم بالشبكات والأمن السيبراني والتقنية، ويعمل على تطوير مهاراته ومشاريعه باستمرار.";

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
                ? "Ali is interested in networking, cybersecurity, Linux, and Kali Linux. His programming and web technologies include Python, C++, Java, C#, JavaScript, PHP, HTML, and CSS. He also studies Oracle and MySQL databases and practices with Nmap and Wireshark."
                : "يهتم علي بمجالات الشبكات والأمن السيبراني وأنظمة Linux وKali Linux. ويتعلم ويعمل باستخدام Python وC++ وJava وC# وJavaScript وPHP وHTML وCSS، كما لديه اهتمام بقواعد بيانات Oracle وMySQL وأدوات Nmap وWireshark.";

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
                ? "Ali is developing educational projects including Nmap Learning Lab for network scanning, Wireshark Learning Lab for packet and traffic analysis, and the Aloosh personal portfolio website."
                : "من أبرز المشاريع التعليمية التي يعمل عليها علي: Nmap Learning Lab لتعلم فحص الشبكات، وWireshark Learning Lab لتحليل الحزم وحركة مرور الشبكة، بالإضافة إلى موقعه الشخصي Aloosh Portfolio.";

        }


        // التدريب العملي و SOC
        if (
            q.includes("soc") ||
            q.includes("siem") ||
            q.includes("الشمول") ||
            q.includes("التدريب") ||
            q.includes("تدرب") ||
            q.includes("port swigger") ||
            q.includes("portswigger") ||
            q.includes("tryhackme")
        ) {

            return isEnglish
                ? "Ali has practical introductory exposure to SOC and SIEM concepts at Al-Shomou Bank, including security monitoring, alerts, and event analysis fundamentals. He also practices web security through PortSwigger Web Security Academy and is currently learning through TryHackMe."
                : "لدى علي تعرض عملي تمهيدي لمفاهيم SOC وSIEM في بنك الشمول، شمل أساسيات المراقبة الأمنية والتنبيهات والأحداث والتحليل. كما يتعلم أمن تطبيقات الويب عبر PortSwigger Web Security Academy، ويواصل التدريب والتعلم عبر TryHackMe.";

        }


        // السيرة الذاتية
        if (
            q.includes("السيرة") ||
            q.includes("cv") ||
            q.includes("resume") ||
            q.includes("تحميل")
        ) {

            return isEnglish
                ? "Ali's CV is available in PDF format. Use the Download CV button below the main profile photo."
                : "السيرة الذاتية لعلي متاحة بصيغة PDF. يمكنك الضغط على زر تحميل السيرة الذاتية الموجود أسفل الصورة الرئيسية.";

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
                ? "You can contact Ali through WhatsApp: +967 779 624 136, email: alhatmyly589@gmail.com, Instagram: @txi.txj, or GitHub: alhatmyly589-rgb."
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
                ? "Ali studies Cybersecurity at the University of Science and Technology. He is interested in networking, system protection, and understanding digital threats."
                : "علي يدرس تخصص الأمن السيبراني في جامعة العلوم والتكنولوجيا، ويهتم بتطوير معرفته في الشبكات وحماية الأنظمة وتحليل التهديدات الرقمية.";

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


        // الشهادات والدورات
        if (
            q.includes("شهادات") ||
            q.includes("شهادة") ||
            q.includes("دورات") ||
            q.includes("دورة") ||
            q.includes("certificates") ||
            q.includes("courses")
        ) {

            return isEnglish
                ? "Ali has listed an English Language Diploma, ICDL, and CCNA and CCNP training courses. He has also undertaken practical SOC/SIEM learning and continues learning through PortSwigger and TryHackMe. Certificate images and verification links can be added when available."
                : "من الدورات والمؤهلات التي ذكرها علي: دبلوم اللغة الإنجليزية، ICDL، ودورات تدريبية في CCNA وCCNP. كما لديه تدريب عملي تمهيدي في SOC وSIEM، ويواصل التعلم عبر PortSwigger وTryHackMe. ستضاف صور الشهادات وروابط التحقق عند توفرها.";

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
                ? "Hello and welcome! I'm Aloosh, the website assistant. Ask me about Ali, his skills, projects, training, CV, or contact details."
                : "يا هلا وسهلاً بك! أنا علوش، مساعد الموقع. اسألني عن علي أو مهاراته أو مشاريعه أو تدريبه أو سيرته الذاتية أو طرق التواصل معه.";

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
            ? "I can help you learn more about Ali Alhatmi, his studies, skills, projects, practical training, courses, CV, and contact information."
            : "سؤالك جميل! أستطيع مساعدتك في معرفة معلومات عن علي الحاتمي، تخصصه، مهاراته، مشاريعه، تدريبه العملي، دوراته، سيرته الذاتية وطرق التواصل معه.";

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
    // 11. صورة الواجهة الرئيسية
    // =====================================

    const heroPhotoFrame = document.getElementById("heroPhotoFrame");

    function toggleHeroPhotoColor() {

        if (!heroPhotoFrame) return;

        heroPhotoFrame.classList.toggle("is-color");

        heroPhotoFrame.setAttribute(
            "aria-label",
            heroPhotoFrame.classList.contains("is-color")
                ? "إعادة الصورة إلى الأبيض والأسود"
                : "إظهار ألوان الصورة الطبيعية"
        );

    }

    if (heroPhotoFrame) {

        heroPhotoFrame.setAttribute("role", "button");
        heroPhotoFrame.setAttribute("tabindex", "0");

        heroPhotoFrame.setAttribute(
            "aria-label",
            "إظهار ألوان الصورة الطبيعية"
        );

        heroPhotoFrame.addEventListener("click", toggleHeroPhotoColor);

        heroPhotoFrame.addEventListener("keydown", function (event) {

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                toggleHeroPhotoColor();
            }

        });

    }


    // =====================================
    // 12. معرض الصور: تجهيز العناصر الأصلية
    // =====================================

    const galleryGrid = document.querySelector(".gallery-grid");

    let originalGalleryItems = [];

    if (galleryGrid) {

        originalGalleryItems = Array.from(
            galleryGrid.querySelectorAll(".gallery-item")
        ).slice(0, 3);

        // الاحتفاظ بثلاث صور أصلية فقط داخل المعرض.
        // لا يتم إنشاء أي نسخ إضافية للصور.
        Array.from(
            galleryGrid.querySelectorAll(".gallery-item")
        ).slice(3).forEach(function (extraItem) {
            extraItem.remove();
        });

    }


    // =====================================
    // 13. تكبير صورة المعرض (Lightbox)
    // =====================================

    const galleryLightbox = document.getElementById("galleryLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const closeGalleryLightbox = document.getElementById("closeGalleryLightbox");
    const lightboxPrev = document.getElementById("lightboxPrev");
    const lightboxNext = document.getElementById("lightboxNext");

    let lightboxIndex = -1;

    function showLightboxImageAt(index) {

        if (!originalGalleryItems.length) return;

        // Loop around smoothly.
        if (index < 0) {
            index = originalGalleryItems.length - 1;
        } else if (index >= originalGalleryItems.length) {
            index = 0;
        }

        const item = originalGalleryItems[index];
        const image = item ? item.querySelector("img") : null;

        if (!image || !lightboxImage) return;

        lightboxIndex = index;

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
    }

    function openGalleryLightbox(image) {

        if (!image || !galleryLightbox || !lightboxImage) return;

        let foundIndex = 0;

        originalGalleryItems.forEach(function (item, index) {
            const itemImage = item.querySelector("img");
            if (itemImage && itemImage.src === image.src) {
                foundIndex = index;
            }
        });

        lightboxIndex = foundIndex;

        showLightboxImageAt(foundIndex);

        galleryLightbox.classList.add("open");
        galleryLightbox.setAttribute("aria-hidden", "false");

        document.body.classList.add("modal-open");

    }

    function closeLightbox() {

        if (!galleryLightbox) return;

        galleryLightbox.classList.remove("open");
        galleryLightbox.setAttribute("aria-hidden", "true");

        if (lightboxImage) {
            lightboxImage.src = "";
        }

        lightboxIndex = -1;

        document.body.classList.remove("modal-open");

    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener("click", function (event) {
            event.stopPropagation();
            if (lightboxIndex < 0) return;
            showLightboxImageAt(lightboxIndex - 1);
        });
    }

    if (lightboxNext) {
        lightboxNext.addEventListener("click", function (event) {
            event.stopPropagation();
            if (lightboxIndex < 0) return;
            showLightboxImageAt(lightboxIndex + 1);
        });
    }


    // =====================================
    // 14. التفاعل مع صور المعرض
    //     - نقرة واحدة: تبديل الأبيض/الألوان لكل صورة بشكل مستقل
    //     - نقرتان: فتح الـ Lightbox
    //     - السحب: يمنع فتح الـ Lightbox أو تبديل اللون
    // =====================================

    originalGalleryItems.forEach(function (item) {

        item.setAttribute("role", "button");
        item.setAttribute("tabindex", "0");

        let clickTimer = null;

        item.addEventListener("click", function (event) {

            // If the user was dragging, ignore this click.
            if (item.dataset.wasDragging === "1") {
                item.dataset.wasDragging = "0";
                return;
            }

            if (clickTimer) {
                // Second click of a double click.
                // Let the dblclick handler take over.
                clearTimeout(clickTimer);
                clickTimer = null;
                return;
            }

            clickTimer = setTimeout(function () {
                clickTimer = null;
                item.classList.toggle("is-color");
            }, 220);

        });

        item.addEventListener("dblclick", function (event) {

            event.preventDefault();

            if (clickTimer) {
                clearTimeout(clickTimer);
                clickTimer = null;
            }

            openGalleryLightbox(item.querySelector("img"));

        });

        item.addEventListener("keydown", function (event) {

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                item.click();
            }

        });

    });


    // =====================================
    // 15. معرض الصور الأفقي (السحب)
    // =====================================

    if (galleryGrid && originalGalleryItems.length > 0) {

        const galleryTrack = document.createElement("div");

        galleryTrack.className = "gallery-track";

        originalGalleryItems.forEach(function (item) {
            galleryTrack.appendChild(item);
        });

        galleryGrid.appendChild(galleryTrack);

        // دعم السحب بالماوس على الأجهزة المكتبية.
        let isDragging = false;
        let startX = 0;
        let scrollStart = 0;
        let dragMoved = false;

        galleryTrack.addEventListener("mousedown", function (event) {

            if (event.button !== 0) return;

            isDragging = true;
            dragMoved = false;

            startX = event.pageX;
            scrollStart = galleryTrack.scrollLeft;

            galleryTrack.classList.add("is-dragging");

        });

        galleryTrack.addEventListener("mousemove", function (event) {

            if (!isDragging) return;

            const distance = event.pageX - startX;

            if (Math.abs(distance) > 5) {
                dragMoved = true;
            }

            galleryTrack.scrollLeft = scrollStart - distance;

        });

        function stopGalleryDragging() {

            if (!isDragging) return;

            isDragging = false;

            galleryTrack.classList.remove("is-dragging");

            // Mark recently dragged items so their click is ignored.
            if (dragMoved) {
                originalGalleryItems.forEach(function (item) {
                    item.dataset.wasDragging = "1";
                });
            }

        }

        galleryTrack.addEventListener("mouseup", stopGalleryDragging);
        galleryTrack.addEventListener("mouseleave", stopGalleryDragging);

        // منع فتح الصورة عند انتهاء سحب الماوس.
        galleryTrack.addEventListener("click", function (event) {

            if (dragMoved) {
                event.preventDefault();
                event.stopPropagation();
                dragMoved = false;
            }

        }, true);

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
    // 16. تفاصيل المشاريع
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
            descriptionAr: "موقع شخصي لعرض المعلومات التعليمية والمهارات والمشاريع وطرق التواصل، مع واجهة تدعم العربية والإنجليزية ومساعد تعريفي باسم علوش.",
            descriptionEn: "A personal website showcasing education, skills, projects, and contact details, with Arabic and English support and an informational assistant named Aloosh."
        }

    };


    document.querySelectorAll(".project-details-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            const projectKey = button.getAttribute("data-project");
            const project = projectDetails[projectKey];

            if (!project || !projectModal) return;

            const isEnglish = document.documentElement.lang === "en";

            if (projectModalTitle) {
                projectModalTitle.textContent =
                    isEnglish ? project.titleEn : project.titleAr;
            }

            if (projectModalDescription) {
                projectModalDescription.textContent =
                    isEnglish ? project.descriptionEn : project.descriptionAr;
            }

            if (projectModalLabel) {
                projectModalLabel.textContent =
                    isEnglish ? "PROJECT DETAILS" : "تفاصيل المشروع";
            }

            projectModal.classList.add("open");
            projectModal.setAttribute("aria-hidden", "false");

            document.body.classList.add("modal-open");

        });

    });


    function closeProjectDetails() {

        if (!projectModal) return;

        projectModal.classList.remove("open");
        projectModal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("modal-open");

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
    // 17. إغلاق النوافذ بزر Escape
    // =====================================

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeLightbox();
            closeProjectDetails();

            if (chatWidget) {
                chatWidget.classList.remove("open");
            }

        }

    });


    console.log("Aloosh Portfolio: Website loaded successfully.");

});