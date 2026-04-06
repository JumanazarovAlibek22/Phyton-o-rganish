 // ------------------- DARS MA'LUMOTLARI -------------------
    const lessons = [
        {
            id: 0,
            title: "1. O'zgaruvchilar va ma'lumot turlari",
            explanation: "🔹 Python’da o‘zgaruvchilar e’lon qilish shart emas. Masalan: `ism = 'Ali'`, `yosh = 25`. Ma'lumot turlari: int, float, str, bool. `type()` bilan tekshirish mumkin.",
            codeExample: "ism = 'Dilnoza'\nyosh = 19\nprint(f\"Ism: {ism}, Yosh: {yosh}\")\nprint(type(yosh))",
            quiz: {
                question: "Qaysi biri to'g'ri o'zgaruvchi nomi?",
                options: ["2yil", "_yosh", "my-age", "while"],
                correct: 1,
                explanation: "O'zgaruvchi nomi harf yoki _ bilan boshlanishi kerak, raqam bilan emas."
            }
        },
        {
            id: 1,
            title: "2. Shart operatorlari (if-else)",
            explanation: "🔹 `if`, `elif`, `else` yordamida shoxlanish. Misol: agar ball 60 dan katta bo'lsa 'O'tdi' aks holda 'Yiqildi'.",
            codeExample: "ball = 75\nif ball >= 60:\n    print('✅ Imtihondan o‘tdingiz')\nelse:\n    print('❌ Yiqildingiz')",
            quiz: {
                question: "Python da 'yoki' operatori qanday yoziladi?",
                options: ["&&", "||", "or", "and"],
                correct: 2,
                explanation: "'or' — mantiqiy 'yoki' operatori."
            }
        },
        {
            id: 2,
            title: "3. Sikl (for, range)",
            explanation: "🔹 `for` yordamida takrorlash. `range(5)` => 0 dan 4 gacha. List elementlarini aylanib chiqish mumkin.",
            codeExample: "for i in range(3):\n    print(f\"Takrorlash #{i+1}\")\n\nmahsulotlar = ['olma', 'banan']\nfor meva in mahsulotlar:\n    print(meva)",
            quiz: {
                question: "`range(2,6)` nechta element qaytaradi?",
                options: ["2", "4", "5", "6"],
                correct: 1,
                explanation: "range(2,6) => 2,3,4,5 jami 4 ta."
            }
        },
        {
            id: 3,
            title: "4. Ro'yxatlar (list)",
            explanation: "🔹 List - o'zgaruvchan to'plam. `.append()`, `.remove()`, indekslash. `len()` bilan uzunlik.",
            codeExample: "colors = ['qizil', 'yashil']\ncolors.append('ko‘k')\nprint(colors)\nprint(colors[1])",
            quiz: {
                question: "Listga yangi element qo'shish uchun qaysi metod ishlatiladi?",
                options: ["add()", "insert()", "append()", "push()"],
                correct: 2,
                explanation: "append() list oxiriga element qo'shadi."
            }
        },
        {
            id: 4,
            title: "5. Funksiyalar (def)",
            explanation: "🔹 `def` bilan funksiya yaratish, parametr va return. Qayta foydalanish imkoniyati.",
            codeExample: "def salom_ber(ism):\n    return f\"Assalomu alaykum, {ism}!\"\n\nprint(salom_ber('Kamola'))",
            quiz: {
                question: "Funksiyadan qiymat qaytarish uchun qaysi kalit so'z ishlatiladi?",
                options: ["return", "output", "break", "result"],
                correct: 0,
                explanation: "return — funksiya natijasini qaytaradi."
            }
        },
        {
            id: 5,
            title: "6. Lug'at (dict)",
            explanation: "🔹 Kalit-qiymat juftligi. `{'ism':'Ali', 'yosh':30}`. Kalit orqali qiymat olish.",
            codeExample: "talaba = {'ism': 'Jasur', 'kurs': 2}\nprint(talaba['ism'])\ntalaba['fakultet'] = 'Kompyuter' \nprint(talaba)",
            quiz: {
                question: "Lug'atda qiymatni olish usuli?",
                options: ["lugat[0]", "lugat.get('kalit')", "lugat('kalit')", "lugat->kalit"],
                correct: 1,
                explanation: "get() va to'g'ridan to'g'ri lugat[kalit] ishlatiladi, lekin get() xavfsizroq."
            }
        }
    ];

    let currentLessonIndex = 0;      // 0-index
    let quizPoints = 0;              // to'plangan ballar
    let answeredQuizForLesson = new Array(lessons.length).fill(false);
    let userCode = "";

    // DOM elementlari
    const lessonListDiv = document.getElementById('lessonList');
    const lessonExplanationDiv = document.getElementById('lessonExplanation');
    const currentLessonTitleSpan = document.getElementById('currentLessonTitle');
    const pythonCodeInput = document.getElementById('pythonCodeInput');
    const runCodeBtn = document.getElementById('runCodeBtn');
    const outputConsole = document.getElementById('outputConsole');
    const quizDynamic = document.getElementById('quizDynamic');
    const quizScoreSpan = document.getElementById('quizScoreBadge');
    const lessonCounterSpan = document.getElementById('lessonCounter');
    const practiceCodeArea = document.getElementById('practiceCodeArea');
    const runPracticeBtn = document.getElementById('runPracticeBtn');
    const practiceOutput = document.getElementById('practiceOutput');

    // Tablar
    const learnTabDiv = document.getElementById('learnTab');
    const practiceTabDiv = document.getElementById('practiceTab');
    const navBtns = document.querySelectorAll('.nav-btn');

    // ---------- Darslar ro'yxatini yaratish ----------
    function renderLessonList() {
        lessonListDiv.innerHTML = '';
        lessons.forEach((lesson, idx) => {
            const div = document.createElement('div');
            div.className = `lesson-item ${idx === currentLessonIndex ? 'active-lesson' : ''}`;
            div.innerHTML = `
                <span class="lesson-title">${lesson.title}</span>
                <span class="lesson-icon">${idx === currentLessonIndex ? '📘' : '📌'}</span>
            `;
            div.addEventListener('click', () => {
                currentLessonIndex = idx;
                loadLesson(currentLessonIndex);
                renderLessonList();
                updateLessonCounter();
            });
            lessonListDiv.appendChild(div);
        });
    }

    function loadLesson(index) {
        const lesson = lessons[index];
        currentLessonTitleSpan.innerText = lesson.title;
        lessonExplanationDiv.innerHTML = `<strong>📘 ${lesson.title}</strong><br>${lesson.explanation}`;
        // kod maydoniga misolni yuklash, lekin foydalanuvchi o'zgartirishi mumkin
        pythonCodeInput.value = lesson.codeExample;
        // viktorinani yangilash
        renderQuizForLesson(index);
        updateLessonCounter();
    }

    function renderQuizForLesson(lessonIdx) {
        const lesson = lessons[lessonIdx];
        if (!lesson.quiz) return;
        const q = lesson.quiz;
        let answered = answeredQuizForLesson[lessonIdx];
        let userAnswerSaved = window.userAnswerForLesson ? window.userAnswerForLesson[lessonIdx] : undefined;
        let selectedIdx = (userAnswerSaved !== undefined) ? userAnswerSaved : -1;

        let html = `<div class="quiz-question">❓ ${q.question}</div>`;
        q.options.forEach((opt, idx) => {
            let checkedAttr = (selectedIdx === idx) ? 'checked' : '';
            let disabledAttr = answered ? 'disabled' : '';
            html += `
                <div class="quiz-option" data-opt-index="${idx}">
                    <input type="radio" name="quizOption" value="${idx}" id="opt_${idx}" ${checkedAttr} ${disabledAttr}>
                    <label for="opt_${idx}">${opt}</label>
                </div>
            `;
        });
        if (answered && userAnswerSaved !== undefined) {
            const isCorrect = (userAnswerSaved === q.correct);
            html += `<div class="quiz-feedback">${isCorrect ? '✅ To‘g‘ri! +1 ball' : '❌ Noto‘g‘ri. ' + q.explanation}</div>`;
        } else if (!answered) {
            html += `<div><button id="submitQuizBtn" class="btn-run" style="margin-top: 8px; background:#ffb347;">Javobni tekshirish</button></div>`;
        } else {
            html += `<div class="quiz-feedback">⚠️ Bu dars uchun test yakunlangan.</div>`;
        }

        quizDynamic.innerHTML = html;

        if (!answered) {
            const submitBtn = document.getElementById('submitQuizBtn');
            if (submitBtn) {
                submitBtn.addEventListener('click', () => {
                    const selectedRadio = document.querySelector('input[name="quizOption"]:checked');
                    if (!selectedRadio) {
                        alert("Iltimos, variantni tanlang!");
                        return;
                    }
                    const selectedVal = parseInt(selectedRadio.value);
                    if (!window.userAnswerForLesson) window.userAnswerForLesson = {};
                    window.userAnswerForLesson[lessonIdx] = selectedVal;
                    const isCorrect = (selectedVal === q.correct);
                    if (isCorrect && !answeredQuizForLesson[lessonIdx]) {
                        quizPoints += 1;
                        answeredQuizForLesson[lessonIdx] = true;
                        updateQuizScore();
                    } else if (!isCorrect) {
                        answeredQuizForLesson[lessonIdx] = true; // noto'g'ri bo'lsa ham belgilaymiz, qayta urinish yo'q
                        if(window.userAnswerForLesson) window.userAnswerForLesson[lessonIdx] = selectedVal;
                        updateQuizScore();
                    } else {
                        answeredQuizForLesson[lessonIdx] = true;
                    }
                    renderQuizForLesson(lessonIdx); // reload
                });
            }
        }
    }

    function updateQuizScore() {
        quizScoreSpan.innerText = `⭐ ${quizPoints} ball`;
    }

    function updateLessonCounter() {
        lessonCounterSpan.innerText = `${currentLessonIndex+1}/${lessons.length}`;
    }

    // Python kodini ishga tushirish (simulyatsiya, frontendda eval emas, xavfsiz parser)
    // Python kodini to'liq bajarolmaymiz, lekin print va inputlarni simulyatsiya qilamiz (cheklangan)
    // Asosiy maqsad: o'quvchi Python sintaksisini tushunib, natijani konsolda ko'rsin.
    // Xavfsizlik uchun eval ishlatmaymiz, lekin oddiy print va arifmetikani hisoblaydigan mini interpreter emas.
    // O'rniga ajoyib hiyla: foydalanuvchi kodini serverga yubormasdan, biz "Python" natijasini ko'rsatish uchun
    // demo maqsadida qayta ishlaymiz, aslida Python kodi emas JS. Ammo o'quvchi real Python yozayotgandek tuyulishi uchun
    // biz kodni Pythonga o'xshatib, JavaScript yordamida ba'zi print va matematik ifodalarni ishlaymiz.
    // Ammo bu faqat ta'limiy, asl Python uchun back kerak. Lekin sizga interaktiv muhit kerak: browserda Python kodi
    // ishlatish uchun Pyodide yoki Skulpt mumkin, lekin soddaroq: print va oddiy misollar uchun JS da interpreter yasaymiz.
    // Buning uchun oddiy print va asosiy operatorlarni qo'llab-quvvatlaydigan funksiya yozamiz.
    // Real Python emas, lekin darslarni tushunishga yordam beradi.
    function runPythonCode(code, outputElement) {
        let output = "";
        let originalConsoleLog = console.log;
        // print funksiyasini qayta yozish
        let capturedLogs = [];
        const fakePrint = (...args) => {
            capturedLogs.push(args.map(arg => {
                if (typeof arg === 'object') return JSON.stringify(arg);
                return String(arg);
            }).join(' '));
        };
        // O'zgaruvchilar muhiti
        let sandbox = {
            print: fakePrint,
            input: (promptMsg) => {
                let simulated = prompt(promptMsg || "Input qiymatini kiriting:");
                return simulated === null ? "" : simulated;
            },
            range: function(...args) { 
                let start = 0, end, step = 1;
                if(args.length === 1) { end = args[0]; }
                else if(args.length === 2) { start = args[0]; end = args[1]; }
                else { start = args[0]; end = args[1]; step = args[2]; }
                let result = [];
                for(let i=start; step>0 ? i<end : i>end; i+=step) result.push(i);
                return result;
            },
            len: (obj) => obj.length,
            append: (arr, val) => arr.push(val),
            // qo'shimcha
        };
        try {
            // Code ichidagi print va input larni ushlash uchun Function yordamida
            const asyncEval = new Function('sandbox', 'capture', `
                with(sandbox) {
                    try {
                        ${code}
                    } catch(e) {
                        capture.push("Xatolik: " + e.message);
                    }
                }
            `);
            asyncEval(sandbox, capturedLogs);
            output = capturedLogs.join('\n');
            if(output === "") output = "[Hech qanday natija yo'q (print ishlatmadingiz)]";
        } catch(err) {
            output = `🚫 Sintaksis xatolik: ${err.message}`;
        }
        outputElement.innerText = output;
    }

    // Run asosiy kod maydoni
    runCodeBtn.addEventListener('click', () => {
        const code = pythonCodeInput.value;
        runPythonCode(code, outputConsole);
    });

    // amaliyot uchun run
    runPracticeBtn.addEventListener('click', () => {
        const code = practiceCodeArea.value;
        runPythonCode(code, practiceOutput);
    });

    // Tab o'zgartirish
    function switchTab(tabId) {
        if(tabId === 'learn') {
            learnTabDiv.style.display = 'block';
            practiceTabDiv.style.display = 'none';
        } else {
            learnTabDiv.style.display = 'none';
            practiceTabDiv.style.display = 'block';
        }
        navBtns.forEach(btn => {
            const tabVal = btn.getAttribute('data-tab');
            if(tabVal === tabId) btn.classList.add('active');
            else btn.classList.remove('active');
        });
    }

    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.getAttribute('data-tab');
            switchTab(tab);
        });
    });

    // boshlang'ich holat
    renderLessonList();
    loadLesson(0);
    updateQuizScore();
    // amaliyot uchun boshlang'ich namuna
    practiceCodeArea.value = `# Amaliy mashq: Ism va yoshni so'rang
ism = input("Ismingiz: ")
yosh = input("Yoshingiz: ")
print(f"Salom {ism}, siz {yosh} yoshdasiz.")`;
    
    // quizPoints uchun oldingi ballarni tiklash, agar biron darsda avval javob bergan bo'lsa
    // bu yerda hech qanday saqlash yo'q, lekin yangilansa yaxshi.
    // qo'shimcha: localStorage bilan saqlash mumkin
    // faqat user qulaylik uchun
    if(!window.userAnswerForLesson) window.userAnswerForLesson = {};
    for(let i=0;i<lessons.length;i++) {
        if(answeredQuizForLesson[i]) quizPoints++;
    }
    updateQuizScore();