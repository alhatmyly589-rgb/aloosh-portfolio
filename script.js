
document.addEventListener("DOMContentLoaded", function () {

    // ==============================
    // 1. سنة الموقع
    // ==============================

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // ==============================
    // 2. القائمة الرئيسية للجوال
    // ==============================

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


    // ==============================
    // 3. مساعد الموقع علوش
    // ==============================

    const aiLauncher = document.getElementById("aiLauncher");
    const chatWidget = document.getElementById("chatWidget");
    const closeChat = document.getElementById("closeChat");

    const chatMessages = document.getElementById("chatMessages");
    const chatForm = document.getElementById("chatForm");
    const chatInput = document.getElementById("chatInput");

    // فتح نافذة علوش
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

    // إغلاق نافذة علوش
    if (closeChat && chatWidget) {

        closeChat.addEventListener("click", function () {
            chatWidget.classList.remove("open");
        });

    }


    // ==============================
    // 4. إضافة الرسائل
    // ==============================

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


    // ==============================
    // 5. ردود علوش
    // ==============================

    function getAlooshResponse(question) {

        const q = question.toLowerCase().trim();

        // التعريف بعلي
        if (
            q.includes("من هو علي") ||
            q.includes("عرف علي") ||
            q.includes("من صاحب الموقع") ||
            q.includes("من انت")
        ) {

            return "أنا علوش، مساعد الموقع الشخصي لعلي الحاتمي. علي طالب أمن سيبراني من عدن، مهتم بالشبكات والأمن السيبراني والتقنية، ويعمل على تطوير مهاراته ومشاريعه باستمرار.";

        }


        // المهارات
        if (
            q.includes("مهارات") ||
            q.includes("خبرات") ||
            q.includes("ماذا يعرف") ||
            q.includes("يتعلم")
        ) {

            return "يهتم علي بمجالات الشبكات والأمن السيبراني، وأنظمة Linux وKali Linux، ولديه اهتمام بلغات Python وC++ وJava وC#، وقواعد بيانات Oracle وMySQL. ويواصل تطوير مهاراته العملية.";

        }


        // المشاريع
        if (
            q.includes("مشاريع") ||
            q.includes("مشروع") ||
            q.includes("اعمال") ||
            q.includes("أعمال")
        ) {

            return "من أبرز المشاريع التعليمية التي يعمل عليها علي: Nmap Learning Lab لتعلم فحص الشبكات، وWireshark Learning Lab لتحليل حركة الشبكة، بالإضافة إلى هذا الموقع الشخصي.";

        }


        // التواصل
        if (
            q.includes("تواصل") ||
            q.includes("اتصل") ||
            q.includes("رقم") ||
            q.includes("واتساب") ||
            q.includes("انستقرام") ||
            q.includes("بريد")
        ) {

            return "يمكنك التواصل مع علي عبر واتساب: 779624136، أو البريد الإلكتروني: alhatmyly589@gmail.com، أو إنستقرام: @txi.txj. ويمكنك أيضاً زيارة حسابه على GitHub باسم alhatmyly589-rgb.";

        }


        // الدراسة
        if (
            q.includes("يدرس") ||
            q.includes("تخصص") ||
            q.includes("جامعة") ||
            q.includes("دراسة")
        ) {

            return "علي يدرس تخصص الأمن السيبراني، ويهتم بتطوير معرفته في الشبكات وحماية الأنظمة وتحليل التهديدات الرقمية.";

        }


        // المدينة
        if (
            q.includes("أين") ||
            q.includes("وين") ||
            q.includes("مكان") ||
            q.includes("مدينة")
        ) {

            return "علي من عدن، اليمن.";

        }


        // الشهادات
        if (
            q.includes("شهادات") ||
            q.includes("شهادة") ||
            q.includes("دورات") ||
            q.includes("دورة")
        ) {

            return "من الدورات والمؤهلات التي ذكرها علي: دبلوم اللغة الإنجليزية، ICDL، ودورات تدريبية في CCNA وCCNP.";

        }


        // تحية
        if (
            q.includes("مرحبا") ||
            q.includes("السلام") ||
            q.includes("هلا") ||
            q.includes("اهلا") ||
            q.includes("أهلا")
        ) {

            return "يا هلا وسهلاً بك! أنا علوش، مساعد الموقع. اسألني عن علي أو مهاراته أو مشاريعه أو طرق التواصل معه.";

        }


        // شكر
        if (
            q.includes("شكرا") ||
            q.includes("مشكور") ||
            q.includes("يعطيك العافية")
        ) {

            return "العفو! سعيد بمساعدتك، وإذا احتجت أي معلومة عن علي أنا موجود.";

        }


        // الرد الافتراضي
        return "سؤالك جميل! أستطيع مساعدتك في معرفة معلومات عن علي الحاتمي، تخصصه، مهاراته، مشاريعه، شهاداته وطرق التواصل معه.";

    }


    // ==============================
    // 6. إرسال الرسائل
    // ==============================

    function sendMessage(message) {

        const cleanMessage = message.trim();

        if (!cleanMessage) return;

        // عرض رسالة المستخدم
        addMessage(cleanMessage, "user");

        // الحصول على رد علوش
        const response = getAlooshResponse(cleanMessage);

        // تأخير بسيط لإظهار الرد
        setTimeout(function () {
            addMessage(response, "bot");
        }, 450);

    }


    // إرسال الرسالة من النموذج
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


    // ==============================
    // 7. الأسئلة السريعة
    // ==============================

    const quickQuestions = document.querySelectorAll("[data-question]");

    quickQuestions.forEach(function (button) {

        button.addEventListener("click", function () {

            const question = button.getAttribute("data-question");

            if (question) {
                sendMessage(question);
            }

        });

    });


    // ==============================
    // 8. إغلاق القائمة عند الضغط خارجها
    // ==============================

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


    // ==============================
    // 9. التمرير السلس للأقسام
    // ==============================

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


    console.log("Aloosh Portfolio: Website loaded successfully.");

});
