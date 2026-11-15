 

        function switchView(viewId) {

            document.querySelectorAll('.page-container').forEach(page => page.classList.remove('active-page'));

            document.getElementById(viewId).classList.add('active-page');

            window.scrollTo({ top: 0, behavior: 'smooth' }); // يرجعك لأول الصفحة لما تبدل بين الصفحات

        }



        function enterPlatform(mode) {

            document.getElementById('bg-overlay').classList.add('dark-mode');

            switchView('view-home');

            const studyCard = document.getElementById('card-study');

            const examCards = document.querySelectorAll('.card-exam');

            const subtitle = document.getElementById('dashboard-subtitle');



            if (mode === 'learn') {

                subtitle.innerText = "Learning Mode Active";

                studyCard.style.display = 'flex';

                examCards.forEach(card => card.style.display = 'none');

            } else if (mode === 'battle') {

                subtitle.innerText = "Battle Mode Active";

                studyCard.style.display = 'none';

                examCards.forEach(card => card.style.display = 'flex');

            }

        }



        function goHome() {

            document.getElementById('bg-overlay').classList.remove('dark-mode');

            switchView('view-landing');

        }



        function toggleAccordion(header) {

            const item = header.parentElement;

            const allItems = document.querySelectorAll('.accordion-item');

            allItems.forEach(i => { if (i !== item) i.classList.remove('active'); });

            item.classList.toggle('active');

        }



        const midtermQuestions = [ {
        q: "أي مما يلي يُعد من المكونات الرئيسية للمزيج الترويجي؟",
        c: ["التجزئة، الاستهداف، التمريض، والفرز", "الإعلان، البيع الشخصي، ترويج المبيعات، والدعاية (النشر)", "التسمية، التغليف، الضمان، والتسعير", "النقل، التخزين، التمويل، والشراء"],
        a: 1,
        exp: "تُعرف هذه العناصر الأربعة (بالإضافة إلى العلاقات العامة والتسويق المباشر) بالمكونات الأساسية للمزيج الترويجي (Promotional Mix) في علم التسويق، بينما تتعلق الخيارات الأخرى باستراتيجيات السوق (STP)، أو عناصر المنتج والتسعير، أو وظائف التوزيع المادي والإمداد."
    },
    {
        q: "اتخاذ قرار الشراء داخل المنزل يندرج تحت المفهوم المباشر لـ 'عادات الشراء المتعلقة بالوقت'.",
        c: ["صح", "خطأ"],
        a: 1,
        exp: "اتخاذ قرار الشراء داخل المنزل أو داخل المتجر يرتبط بالمكان (عادات الشراء المتعلقة بالمكان)، وليس بالوقت (التي تشمل توقيت الشراء مثل الصباح أو المساء، أو بداية الشهر ونهايته)."
    },
    {
        q: "أي مما يلي لا يعتبر عنصراً من عناصر المزيج الترويجي (Promotion Mix)؟",
        c: ["التسعير", "البيع الشخصي", "ترويج المبيعات", "الإعلان"],
        a: 0,
        exp: "التسعير (Pricing) هو أحد عناصر المزيج التسويقي (4Ps) (المنتج، السعر، المكان، الترويج)، بينما البيع الشخصي وترويج المبيعات والإعلان هي من عناصر المزيج الترويجي."
    },
    {
        q: "الإنتاج هو الذي يحقق المنفعة المكانية والزمانية ومنفعة التملك للسلعة.",
        c: ["صح", "خطأ"],
        a: 1,
        exp: "التسويق هو الذي يخلق المنفعة المكانية والزمانية ومنفعة التملك (الحيازة) للسلعة، بينما يقتصر دور الإنتاج على خلق المنفعة الشكلية (تحويل المواد الخام إلى منتج نهائي)."
    },
    {
        q: "الدوافع الأولية تهدف إلى توجيه المستهلك نحو اختيار ماركة تجارية محددة لمنتج معين.",
        c: ["صح", "خطأ"],
        a: 1,
        exp: "الدوافع الانتقائية (Selective Motives) هي التي توجه المستهلك نحو اختيار ماركة تجارية محددة أو طراز معين من المنتج، بينما الدوافع الأولية (Primary Motives) تهدف إلى إثارة رغبة المستهلك في شراء فئة المنتج بشكل عام دون تحديد علامة تجارية معينة."
    },
    {
        q: "أي مما يلي يُعد من أسس تجزئة أسواق المشترين الصناعيين؟",
        c: ["المرحلة العمرية للمشتري", "دورة حياة الأسرة", "الدوافع العاطفية الفردية", "نوع النشاط وحجم المنظمة وموقعها الجغرافي"],
        a: 3,
        exp: "تعتمد تجزئة أسواق المشترين الصناعيين (B2B) على خصائص المنظمات والشركات مثل: نوع الصناعة أو النشاط، حجم المنظمة (عدد الموظفين أو حجم المبيعات)، والموقع الجغرافي، بينما الخيارات الأخرى (العمر، دورة حياة الأسرة، الدوافع الفردية) تُستخدم لتجزئة أسواق المستهلك النهائي (B2C)."
    },
    {
        q: "أي من المداخل التالية يعتبر من المداخل التقليدية لدراسة التسويق؟",
        c: ["مدخل البيئة الكلية", "مدخل الاستراتيجيات", "مدخل الوظائف", "مدخل النظم"],
        a: 2,
        exp: "تُقسم مداخل دراسة التسويق إلى المداخل التقليدية وتشمل مدخل الوظائف (الوظيفي) والمدخل السلعي والمدخل المؤسسي، والمداخل الحديثة وتشمل مدخل النظم والمدخل الإداري/الاستراتيجي ومدخل البيئة الكلية والمدخل الاجتماعي."
    },
    {
        q: "الثقافة تعتبر قاسماً مشتركاً يؤثر على تحديد الحاجات الأساسية للإنسان بينما لا تؤثر على وسائل إشباع هذه الحاجات.",
        c: ["صح", "خطأ"],
        a: 1,
        exp: "الحاجات الأساسية للإنسان (كالطعام والشراب والملبس) واحدة ومشتركة بين جميع البشر، بينما تؤثر الثقافة بشكل مباشر على الوسائل والطرق التي يختارها الفرد لإشباع هذه الحاجات (مثل نوعية الطعام المفضل أو أسلوب الملابس)."
    },
    {
        q: "الرغبة هي الشعور بعدم الارتياح ونقص شيء ما مثل الجوع أو العطش.",
        c: ["صح", "خطأ"],
        a: 1,
        exp: "الحاجة (Need) هي الشعور بالحرمان أو عدم الارتياح ونقص شيء أساسي لدى الإنسان مثل الجوع أو العطش، بينما الرغبة (Want) هي الشكل أو الوسيلة المحددة التي يفضلها الفرد لإشباع تلك الحاجة وفقاً لثقافته وشخصيته (مثل الرغبة في تناول وجبة معينة عند الشعور بالجوع)."
    },
    {
        q: "التسويق لا يهتم أبداً بتقديم الأفكار أو الأشخاص بل يقتصر على السلع الملموسة فقط.",
        c: ["صح", "خطأ"],
        a: 1,
        exp: "لا يقتصر التسويق على السلع الملموسة فقط، بل يمتد نطاقه ليشمل الخدمات غير الملموسة، والأفكار (التسويق الاجتماعي)، والأشخاص (مثل الحملات الانتخابية أو الفنانين والرياضيين)، والأماكن، والمنظمات، والأحداث."
    },
    {
        q: "التسعير لا يُعد وظيفة تسويقية حيوية بل هو قرار مالي إداري بحت يتم بمعزل عن التسويق.",
        c: ["صح", "خطأ"],
        a: 1,
        exp: "التسعير (Price) هو أحد العناصر الأربعة الأساسية للمزيج التسويقي (4Ps)، ويُعد وظيفة تسويقية حيوية تؤثر بشكل مباشر على حجم الطلب والربحية ومكانة المنتج في السوق، لذا لا يمكن تحديده بمعزل عن استراتيجيات التسويق وبقية عناصر المزيج التسويقي."
    },
    {
        q: "أي مما يلي يُعد من المحددات الفردية لسلوك المستهلك؟",
        c: ["الإدراك والدوافع", "دورة حياة الأسرة", "الطبقات الاجتماعية", "عادات المستهلك في الشراء"],
        a: 0,
        exp: "تُصنَّف العوامل المؤثرة في سلوك المستهلك إلى المحددات الفردية (الداخلية/النفسية) وتشمل الإدراك والدوافع والتعلم والاتجاهات والشخصية، والمحددات الاجتماعية (البيئية) وتشمل الأسرة ودورة حياة الأسرة والطبقات الاجتماعية والجماعات المرجعية والثقافة."
    },
    {
        q: "اعتبر التعريف الأول للجمعية الأمريكية للتسويق أن التسويق يمارس في منظمات الأعمال غير الربحية فقط.",
        c: ["صح", "خطأ"],
        a: 1,
        exp: "ركّز التعريف الأول للجمعية الأمريكية للتسويق (AMA) على منظمات الأعمال التي تهدف للربح فقط (باعتباره نشاطاً يوجه تدفق السلع والخدمات من المنتج إلى المستهلك)، وكان من أبرز الانتقادات الموجهة له إغفاله للمنظمات غير الربحية، على عكس ما ورد في السؤال."
    },
    {
        q: "التعريف الذي نظر إلى دور التسويق في رفاهية الأمم وأنه يؤدي إلى رفع مستوى المعيشة للجيل الحالي والأجيال القادمة هو:",
        c: ["التسويق هو نشاط إنساني يوجه لتحقيق الحاجات", "التسويق هو مجموعة الوظائف المتعلقة بتدفق السلع", "التسويق هو تخطيط وتنفيذ تسعير وتوزيع الأفكار", "التسويق هو تسليم مستوى المعيشة"],
        a: 3,
        exp: "يُعرف هذا التعريف بتعريف بول مازور (Paul Mazur)، الذي ربط فيه التسويق بالجانب الاجتماعي والاقتصادي ودوره في رفاهية المجتمع وتحسين مستوى معيشة الأفراد."
    },
    {
        q: "البيع الشخصي يتم من خلال المقابلة الشخصية بين ممثل الشركة (رجل البيع) والعميل.",
        c: ["صح", "خطأ"],
        a: 0,
        exp: "يُعرَّف البيع الشخصي (Personal Selling) بأنه عملية اتصال مباشر (وجهاً لوجه) بين مندوب أو رجل البيع الممثل للشركة والعميل المرتقب، بهدف إقناعه بشراء المنتج أو الخدمة وبناء علاقة طويلة الأمد معه."
    }];

        const lastYearQuestions = [{ q: "اكتب سؤال العام الماضي هنا؟", c: ["الاختيار الأول", "الاختيار الثاني", "الاختيار الثالث", "الاختيار الرابع"], a: 2, exp: "الشرح هنا" }];

        const generalQuestions = [{ q: "اكتب سؤال الكويز العام هنا؟", c: ["الاختيار الأول", "الاختيار الثاني", "الاختيار الثالث", "الاختيار الرابع"], a: 1, exp: "الشرح هنا" }];

        const comprehensiveQuestions = [{ q: "اكتب سؤال الاختبار الشامل هنا؟", c: ["الاختيار الأول", "الاختيار الثاني", "الاختيار الثالث", "الاختيار الرابع"], a: 3, exp: "الشرح هنا" }];



        let activeQuiz = [];

        let currentIndex = 0;

        let correctAnswers = 0;

        let wrongAnswers = 0;

        let hasAnswered = false;



        function startQuiz(type) {

            if (type === 'midterm') { activeQuiz = midtermQuestions; document.getElementById('quiz-title').innerText = "الميدتيرم"; }

            else if (type === 'lastYear') { activeQuiz = lastYearQuestions; document.getElementById('quiz-title').innerText = "العام الماضي"; }

            else if (type === 'general') { activeQuiz = generalQuestions; document.getElementById('quiz-title').innerText = "بنك الكويز"; }

            

            currentIndex = 0; correctAnswers = 0; wrongAnswers = 0;

            switchView('view-quiz');

            renderQuestion();

        }



        function startComprehensiveQuiz() {

            activeQuiz = comprehensiveQuestions; 

            currentIndex = 0; correctAnswers = 0; wrongAnswers = 0;

            document.getElementById('quiz-title').innerText = "الاختبار الشامل";

            switchView('view-quiz'); 

            renderQuestion(); 

        }



        function renderQuestion() {

            hasAnswered = false;

            document.getElementById('btn-next').style.display = 'none';

            document.getElementById('explanation-box').style.display = 'none';

            

            document.getElementById('val-correct').innerText = correctAnswers;

            document.getElementById('val-wrong').innerText = wrongAnswers;

            document.getElementById('val-remain').innerText = activeQuiz.length - currentIndex;

            

            let progress = (currentIndex / activeQuiz.length) * 100;

            document.getElementById('progress-bar').style.width = progress + '%';



            let currentQ = activeQuiz[currentIndex];

            if(!currentQ) return; 

            

            document.getElementById('question-text').innerText = `${currentIndex + 1}. ${currentQ.q}`;

            let container = document.getElementById('options-container');

            container.innerHTML = '';

            

            currentQ.c.forEach((choice, index) => {

                let btn = document.createElement('button');

                btn.className = 'option-btn';

                btn.innerText = choice;

                btn.onclick = () => checkAnswer(index, btn);

                container.appendChild(btn);

            });

        }



        function checkAnswer(selectedIndex, clickedBtn) {

            if (hasAnswered) return;

            hasAnswered = true;

            let currentQ = activeQuiz[currentIndex];

            let buttons = document.querySelectorAll('.option-btn');

            buttons.forEach(btn => btn.disabled = true);



            if (selectedIndex === currentQ.a) {

                clickedBtn.classList.add('correct-ans'); 

                correctAnswers++;

            } else {

                clickedBtn.classList.add('wrong-ans'); 

                buttons[currentQ.a].classList.add('correct-ans'); 

                wrongAnswers++;

            }

            

            document.getElementById('val-correct').innerText = correctAnswers;

            document.getElementById('val-wrong').innerText = wrongAnswers;

            

            let expBox = document.getElementById('explanation-box');

            expBox.innerHTML = `<strong>إضاءة:</strong> ${currentQ.exp || "الإجابة الصحيحة مظللة بالأخضر"}`;

            expBox.style.display = 'block';

            

            document.getElementById('btn-next').style.display = 'block';

        }



        function processNext() {

            currentIndex++;

            if (currentIndex < activeQuiz.length) { 

                renderQuestion(); 

            } else {

                document.getElementById('progress-bar').style.width = '100%';

                switchView('view-score');

                

                let percentage = Math.round((correctAnswers / activeQuiz.length) * 100) || 0;

                document.getElementById('score-value').innerText = percentage + '%';

                document.getElementById('score-fraction').innerText = `${correctAnswers} إجابات صحيحة من أصل ${activeQuiz.length}`;

                document.getElementById('score-circle').style.background = `conic-gradient(var(--neon-cyan) ${percentage}%, transparent 0%)`;

                

                if(percentage >= 50) fireConfetti(); 

            }

        }



        function fireConfetti() {

            var duration = 3000; 

            var end = Date.now() + duration;

            (function frame() {

                confetti({ particleCount: 4, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#00e5ff', '#ff2a75', '#ffffff'] });

                confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#00e5ff', '#ff2a75', '#ffffff'] });

                if (Date.now() < end) requestAnimationFrame(frame);

            }());

        }

    
