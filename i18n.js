(() => {
  const translations = {
    "Бухгалтерский и налоговый учёт для ТОО и ИП": { en: "Accounting and tax for LLPs and sole proprietors", kk: "ЖШС мен ЖК-ға арналған бухгалтерлік және салықтық есеп" },
    "Консалтинговая компания из Шымкента": { en: "A consulting company from Shymkent", kk: "Шымкенттегі консалтингтік компания" },
    "Что вы получаете": { en: "What you get", kk: "Сіз не аласыз" },
    "Наверх": { en: "Back to top", kk: "Жоғарыға" },
    "GYG ACADEMY — решения для бизнеса в Казахстане": { en: "GYG ACADEMY — business solutions in Kazakhstan", kk: "GYG ACADEMY — Қазақстандағы бизнес шешімдері" },
    "GYG ACADEMY — профессиональные решения для бизнеса": { en: "GYG ACADEMY — professional business solutions", kk: "GYG ACADEMY — бизнеске арналған кәсіби шешімдер" },
    "Профессиональные решения для бизнеса": { en: "Professional business solutions", kk: "Бизнеске арналған кәсіби шешімдер" },
    "GYG ACADEMY — бухгалтерский учёт, налоговое сопровождение, кадровое делопроизводство и консультации для бизнеса в Казахстане.": { en: "GYG ACADEMY — accounting, tax support, HR administration and business consulting in Kazakhstan.", kk: "GYG ACADEMY — Қазақстандағы бухгалтерлік есеп, салықтық сүйемелдеу, кадрлық құжат айналымы және бизнес кеңестері." },
    "Бухгалтерия, налоги, кадры и консультации для предпринимателей в Казахстане.": { en: "Accounting, tax, HR and business consulting for entrepreneurs in Kazakhstan.", kk: "Қазақстан кәсіпкерлеріне бухгалтерлік есеп, салық, кадрлық қызмет және бизнес кеңестері." },
    "Перейти к содержимому": { en: "Skip to content", kk: "Негізгі мазмұнға өту" },
    "Язык сайта": { en: "Site language", kk: "Сайт тілі" },
    "Русский": { en: "Russian", kk: "Орысша" },
    "Английский": { en: "English", kk: "Ағылшынша" },
    "Казахский": { en: "Kazakh", kk: "Қазақша" },
    "GYG ACADEMY — на главную": { en: "GYG ACADEMY — home", kk: "GYG ACADEMY — басты бет" },
    "Открыть меню": { en: "Open menu", kk: "Мәзірді ашу" },
    "Закрыть меню": { en: "Close menu", kk: "Мәзірді жабу" },
    "Главная навигация": { en: "Main navigation", kk: "Негізгі навигация" },
    "О компании": { en: "About us", kk: "Біз туралы" },
    "Услуги": { en: "Services", kk: "Қызметтер" },
    "Почему мы": { en: "Why us", kk: "Неліктен біз" },
    "Форматы": { en: "Engagement options", kk: "Ынтымақтастық түрлері" },
    "Этапы": { en: "Process", kk: "Кезеңдер" },
    "FAQ": { en: "FAQ", kk: "FAQ" },
    "Контакты": { en: "Contact", kk: "Байланыс" },
    "Обсудить задачу": { en: "Discuss your needs", kk: "Міндетті талқылау" },
    "KAZAKHSTAN": { en: "KAZAKHSTAN", kk: "ҚАЗАҚСТАН" },
    "Ваш бизнес заслуживает": { en: "Your business deserves", kk: "Сіздің бизнесіңіз лайық" },
    "профессиональных решений.": { en: "professional solutions.", kk: "кәсіби шешімдерге." },
    "GYG ACADEMY — помогаем находить возможности, решать сложные задачи и развивать ваш бизнес.": { en: "GYG ACADEMY helps you find opportunities, solve complex challenges and grow your business.", kk: "GYG ACADEMY мүмкіндіктерді табуға, күрделі міндеттерді шешуге және бизнесіңізді дамытуға көмектеседі." },
    "Бухгалтерский учёт, налоговое сопровождение, кадровое делопроизводство и консультации для бизнеса в Казахстане.": { en: "Accounting, tax support, HR administration and business consulting in Kazakhstan.", kk: "Қазақстандағы бухгалтерлік есеп, салықтық сүйемелдеу, кадрлық құжат айналымы және бизнес кеңестері." },
    "Получить консультацию": { en: "Request a consultation", kk: "Кеңес сұрау" },
    "Наши услуги": { en: "Our services", kk: "Қызметтеріміз" },
    "Понятные договорённости.": { en: "Clear agreements.", kk: "Түсінікті келісімдер." },
    "Внимание к задачам компании.": { en: "Focused on your business needs.", kk: "Компанияңыздың міндеттеріне назар." },
    "Решения начинаются": { en: "Solutions start", kk: "Шешімдер" },
    "с точного понимания задачи": { en: "with a clear understanding of the need", kk: "міндетті нақты түсінуден басталады" },
    "Финансы · Налоги": { en: "Finance · Tax", kk: "Қаржы · Салық" },
    "Деловая встреча команды в современном офисе": { en: "A business meeting in a modern office", kk: "Заманауи кеңседегі іскерлік кездесу" },
    "Рабочий процесс: специалисты изучают документы и финансовые данные": { en: "Specialists reviewing documents and financial data", kk: "Мамандар құжаттар мен қаржылық деректерді қарап жатыр" },
    "Команда · Процессы": { en: "People · Processes", kk: "Команда · Үдерістер" },
    "Выберите направление": { en: "Choose a service", kk: "Қызмет бағытын таңдаңыз" },
    "Бухгалтерия": { en: "Accounting", kk: "Бухгалтерлік есеп" },
    "Налоги": { en: "Tax", kk: "Салық" },
    "Кадры": { en: "HR", kk: "Кадрлар" },
    "Консалтинг": { en: "Consulting", kk: "Кеңес беру" },
    "О КОМПАНИИ": { en: "ABOUT US", kk: "КОМПАНИЯ ТУРАЛЫ" },
    "01 / О КОМПАНИИ": { en: "01 / ABOUT US", kk: "01 / КОМПАНИЯ ТУРАЛЫ" },
    "Сильный бизнес начинается": { en: "Strong businesses start", kk: "Мықты бизнес" },
    "с ясности.": { en: "with clarity.", kk: "айқындықтан басталады." },
    "GYG ACADEMY — практичная поддержка предпринимателей в Казахстане.": { en: "GYG ACADEMY provides practical support for entrepreneurs in Kazakhstan.", kk: "GYG ACADEMY Қазақстан кәсіпкерлеріне практикалық қолдау көрсетеді." },
    "Мы помогаем вести бухгалтерские и кадровые процессы, разбираться в налоговых задачах и принимать решения на основе понятной информации.": { en: "We help manage accounting and HR processes, work through tax matters and make decisions with clear information.", kk: "Бухгалтерлік және кадрлық үдерістерді жүргізуге, салық мәселелерін шешуге және түсінікті ақпарат негізінде шешім қабылдауға көмектесеміз." },
    "Сначала мы знакомимся с контекстом компании и уточняем запрос. Затем согласуем объём работ, порядок взаимодействия и условия — чтобы с самого начала было ясно, кто и за что отвечает.": { en: "First, we learn about your company and clarify your needs. Then we agree on the scope, workflow and terms so responsibilities are clear from the start.", kk: "Алдымен компанияңыздың жағдайын түсініп, сұранысты нақтылаймыз. Содан кейін жұмыс көлемін, өзара іс-қимыл тәртібін және шарттарды келісіп, жауапкершілікті басынан айқындаймыз." },
    "Расскажите о своей задаче": { en: "Tell us what you need", kk: "Міндетіңіз туралы айтыңыз" },
    "Профессиональный подход": { en: "A professional approach", kk: "Кәсіби тәсіл" },
    "к реальным задачам бизнеса": { en: "to real business needs", kk: "нақты бизнес міндеттеріне" },
    "НАША ЦЕЛЬ": { en: "OUR PURPOSE", kk: "БІЗДІҢ МАҚСАТЫМЫЗ" },
    "Освободить ваше внимание для развития компании.": { en: "Free up your time to focus on growing your business.", kk: "Компанияңызды дамытуға уақытыңызды босату." },
    "Мы берём на себя согласованные учётные и организационные задачи, объясняем процесс и помогаем определить следующие шаги.": { en: "We take care of agreed accounting and operational tasks, explain the process and help define next steps.", kk: "Келісілген есеп және ұйымдастыру міндеттерін атқарып, үдерісті түсіндіреміз және келесі қадамдарды анықтауға көмектесеміз." },
    "Точность": { en: "Accuracy", kk: "Дәлдік" },
    "В работе с данными и документами.": { en: "In handling data and documents.", kk: "Деректермен және құжаттармен жұмыс." },
    "Прозрачность": { en: "Transparency", kk: "Ашықтық" },
    "В условиях и взаимодействии.": { en: "In terms and communication.", kk: "Шарттар мен өзара іс-қимылда." },
    "Партнёрство": { en: "Partnership", kk: "Серіктестік" },
    "Внимание к вашему контексту.": { en: "Attentive to your business context.", kk: "Сіздің бизнес жағдайыңызға назар." },
    "02 / НАПРАВЛЕНИЯ": { en: "02 / SERVICES", kk: "02 / ҚЫЗМЕТ БАҒЫТТАРЫ" },
    "Поддержка для": { en: "Support for", kk: "Маңызды міндеттерге" },
    "важных задач.": { en: "important business needs.", kk: "арналған қолдау." },
    "Работаем в рамках направлений компании. Конкретный состав и формат помощи определяем после обсуждения вашей ситуации.": { en: "We work across our core service areas. We define the scope and format after discussing your situation.", kk: "Компаниямыздың негізгі бағыттары бойынша жұмыс істейміз. Қызмет көлемі мен түрін жағдайыңызды талқылағаннан кейін анықтаймыз." },
    "Бухгалтерский учёт": { en: "Accounting", kk: "Бухгалтерлік есеп" },
    "Помогаем поддерживать порядок в учётных данных и документах, готовить отчётность и организовывать регулярные бухгалтерские процессы.": { en: "We help keep accounting data and documents in order, prepare reports and organize recurring accounting work.", kk: "Есеп деректері мен құжаттарын реттеуге, есептілікті дайындауға және тұрақты бухгалтерлік үдерістерді ұйымдастыруға көмектесеміз." },
    "Для кого:": { en: "Who it is for:", kk: "Кімдерге арналған:" },
    "предпринимателей и компаний, которым нужна помощь с учётом и отчётными задачами.": { en: "Entrepreneurs and companies that need help with accounting and reporting.", kk: "Есеп пен есептілік бойынша көмек қажет кәсіпкерлер мен компанияларға." },
    "Подробнее": { en: "Learn more", kk: "Толығырақ" },
    "Состав работ зависит от деятельности компании и текущего состояния учёта. Перед началом уточняем исходные данные, задачи и ожидаемый формат взаимодействия.": { en: "The scope depends on your business and current accounting setup. Before starting, we clarify the available information, needs and preferred workflow.", kk: "Жұмыс көлемі компания қызметі мен есептің қазіргі жағдайына байланысты. Бастамас бұрын бастапқы деректерді, міндеттерді және өзара жұмыс түрін нақтылаймыз." },
    "Преимущество: единый и понятный порядок работы с учётными задачами.": { en: "Benefit: one clear process for accounting tasks.", kk: "Артықшылығы: есеп міндеттерін жүргізудің бірізді әрі түсінікті тәртібі." },
    "Оставить заявку": { en: "Send an inquiry", kk: "Өтінім қалдыру" },
    "Налоговое сопровождение": { en: "Tax support", kk: "Салықтық сүйемелдеу" },
    "Помогаем разобраться в текущих налоговых вопросах, подготовить необходимые сведения и организовать работу с согласованными сроками.": { en: "We help clarify current tax matters, prepare the required information and organize work around agreed deadlines.", kk: "Ағымдағы салық мәселелерін түсінуге, қажетті мәліметтерді дайындауға және келісілген мерзімдер бойынша жұмысты ұйымдастыруға көмектесеміз." },
    "бизнеса, которому важно понимать свои задачи, документы и дальнейшие действия.": { en: "Businesses that need clarity on their obligations, documents and next steps.", kk: "Міндеттері, құжаттары және келесі қадамдары түсінікті болғанын қалайтын бизнеске." },
    "Начинаем с уточнения вопроса и имеющихся материалов. Объём сопровождения и перечень работ согласуются индивидуально.": { en: "We start by clarifying the question and reviewing available materials. The scope of support is agreed individually.", kk: "Алдымен сұрақты нақтылап, қолда бар материалдарды қараймыз. Сүйемелдеу көлемі жеке келісіледі." },
    "Преимущество: сложные вопросы и последовательность действий становятся яснее.": { en: "Benefit: complex questions and next steps become clearer.", kk: "Артықшылығы: күрделі мәселелер мен әрекеттер реті айқындалады." },
    "Кадровое делопроизводство": { en: "HR administration", kk: "Кадрлық құжат айналымы" },
    "Помогаем оформлять кадровые документы и выстраивать понятный порядок работы с кадровыми процессами и данными сотрудников.": { en: "We help prepare HR documents and establish a clear process for personnel matters and employee records.", kk: "Кадрлық құжаттарды рәсімдеуге және кадр үдерістері мен қызметкерлер деректерін жүргізудің түсінікті тәртібін құруға көмектесеміз." },
    "компаний, которым нужна поддержка в оформлении и организации кадровых документов.": { en: "Companies that need help preparing and organizing HR documents.", kk: "Кадрлық құжаттарды рәсімдеу мен ұйымдастыруға қолдау қажет компанияларға." },
    "Сначала уточняем существующий процесс и потребности компании, затем определяем, какие задачи и документы входят в согласованный объём.": { en: "We first review your current process and needs, then define which tasks and documents are included in the agreed scope.", kk: "Алдымен қолданыстағы үдеріс пен қажеттіліктерді анықтап, келісілген жұмыс көлеміне кіретін міндеттер мен құжаттарды белгілейміз." },
    "Преимущество: кадровые задачи ведутся в согласованном и понятном формате.": { en: "Benefit: HR tasks follow an agreed, easy-to-understand process.", kk: "Артықшылығы: кадрлық міндеттер келісілген әрі түсінікті тәртіппен орындалады." },
    "Консультации для бизнеса": { en: "Business consulting", kk: "Бизнес бойынша кеңес беру" },
    "Обсуждаем практические вопросы компании, помогаем структурировать информацию и рассмотреть возможные варианты дальнейших действий.": { en: "We discuss practical business questions, organize the information and consider possible next steps.", kk: "Компанияның практикалық мәселелерін талқылап, ақпаратты жүйелеуге және келесі қадамдардың нұсқаларын қарастыруға көмектесеміз." },
    "предпринимателей, которым важно получить профессиональный взгляд на конкретный бизнес-вопрос.": { en: "Entrepreneurs who want a professional perspective on a specific business question.", kk: "Нақты бизнес мәселесі бойынша кәсіби пікір алғысы келетін кәсіпкерлерге." },
    "Вы описываете задачу, мы уточняем детали и согласуем тему, формат консультации и ожидаемый результат разговора.": { en: "You describe the need; we clarify the details and agree on the consultation topic, format and expected outcome.", kk: "Сіз міндетті сипаттайсыз, біз мән-жайды нақтылап, кеңес тақырыбын, форматын және күтілетін нәтижені келісеміз." },
    "Преимущество: фокус на вашем запросе и понятных следующих шагах.": { en: "Benefit: focused advice and clear next steps.", kk: "Артықшылығы: сұранысыңызға бағытталған кеңес және түсінікті келесі қадамдар." },
    "03 / ПРЕИМУЩЕСТВА": { en: "03 / WHY CLIENTS CHOOSE US", kk: "03 / АРТЫҚШЫЛЫҚТАРЫМЫЗ" },
    "Почему нам доверяют": { en: "Why businesses trust us with", kk: "Неліктен бизнес бізге" },
    "бизнес-задачи?": { en: "their business needs?", kk: "міндеттерін сеніп тапсырады?" },
    "Профессиональное сопровождение строится на ясных ожиданиях, внимании к деталям и уважении к вашему времени.": { en: "Professional support is built on clear expectations, attention to detail and respect for your time.", kk: "Кәсіби қолдау нақты күтулерге, егжей-тегжейге назарға және уақытыңызды құрметтеуге негізделеді." },
    "Индивидуальный подход": { en: "A tailored approach", kk: "Жеке тәсіл" },
    "Учитываем особенности компании и обсуждаем решения исходя из вашего запроса.": { en: "We consider your company’s specifics and discuss solutions based on your needs.", kk: "Компанияңыздың ерекшеліктерін ескеріп, сұранысыңызға сай шешімдерді талқылаймыз." },
    "Профессиональная поддержка": { en: "Professional support", kk: "Кәсіби қолдау" },
    "Остаёмся на связи в рамках согласованного объёма и сопровождаем задачи по этапам.": { en: "We stay in touch within the agreed scope and support tasks through each stage.", kk: "Келісілген жұмыс көлемінде байланыста болып, міндеттерді кезең-кезеңімен сүйемелдейміз." },
    "Прозрачные условия": { en: "Transparent terms", kk: "Ашық шарттар" },
    "До начала работ обсуждаем стоимость, этапы и формат взаимодействия.": { en: "We discuss fees, stages and ways of working before the work begins.", kk: "Жұмыс басталғанға дейін құнын, кезеңдерін және өзара жұмыс тәртібін талқылаймыз." },
    "Экономия времени": { en: "Save time", kk: "Уақытты үнемдеу" },
    "Помогаем систематизировать процессы и уменьшить лишнюю организационную нагрузку.": { en: "We help organize processes and reduce unnecessary administrative work.", kk: "Үдерістерді жүйелеп, артық ұйымдастыру жүктемесін азайтуға көмектесеміз." },
    "Комплексный взгляд": { en: "A broader perspective", kk: "Кешенді көзқарас" },
    "Учитываем связь учётных, налоговых, кадровых и консультационных задач бизнеса.": { en: "We consider how accounting, tax, HR and consulting needs connect across your business.", kk: "Бухгалтерлік, салықтық, кадрлық және кеңес беру міндеттерінің өзара байланысын ескереміз." },
    "Фокус на цели": { en: "Focus on your goals", kk: "Мақсатқа бағдар" },
    "Фиксируем задачу и согласуем ожидаемый результат до начала сотрудничества.": { en: "We define the need and agree on the expected outcome before work begins.", kk: "Жұмыс басталғанға дейін міндетті нақтылап, күтілетін нәтижені келісеміз." },
    "Оперативная связь": { en: "Responsive communication", kk: "Жедел байланыс" },
    "Выбирайте удобный способ обращения: форма сайта, телефон или WhatsApp.": { en: "Contact us in the way that suits you: website form, phone or WhatsApp.", kk: "Өзіңізге ыңғайлы жолмен хабарласыңыз: сайт формасы, телефон немесе WhatsApp." },
    "Ответственный подход": { en: "A responsible approach", kk: "Жауапты тәсіл" },
    "Относимся внимательно к договорённостям, документам и согласованным срокам.": { en: "We take agreements, documents and deadlines seriously.", kk: "Келісімдерге, құжаттарға және келісілген мерзімдерге мұқият қараймыз." },
    "04 / ФОРМАТЫ СОТРУДНИЧЕСТВА": { en: "04 / WAYS TO WORK TOGETHER", kk: "04 / ЫНТЫМАҚТАСТЫҚ ТҮРЛЕРІ" },
    "Решение именно": { en: "A solution designed", kk: "Бизнесіңізге сай" },
    "для вашего бизнеса.": { en: "for your business.", kk: "бизнесіңізге арналған." },
    "Это варианты обсуждения услуг, а не акции: состав, стоимость и условия согласуются до начала сотрудничества.": { en: "These are service options to discuss, not promotions. Scope, fees and terms are agreed before work begins.", kk: "Бұл — акциялар емес, қызмет түрлерін талқылау нұсқалары. Жұмыс басталғанға дейін көлемі, құны және шарттары келісіледі." },
    "01 / СТАРТ": { en: "01 / FIRST STEP", kk: "01 / БАСТАУ" },
    "Первичная консультация": { en: "Initial consultation", kk: "Алғашқы кеңес" },
    "Обсудить текущую ситуацию, уточнить вопрос и определить возможные следующие шаги.": { en: "Discuss your situation, clarify the question and identify possible next steps.", kk: "Жағдайды талқылап, сұрақты нақтылап, келесі қадамдарды анықтау." },
    "Узнать подробнее": { en: "Learn more", kk: "Толығырақ білу" },
    "02 / ПОДДЕРЖКА": { en: "02 / ONGOING SUPPORT", kk: "02 / ТҰРАҚТЫ ҚОЛДАУ" },
    "Комплексное сопровождение": { en: "Comprehensive support", kk: "Кешенді сүйемелдеу" },
    "Обсудить объединение актуальных учётных, налоговых и кадровых задач в согласованный формат работы.": { en: "Bring current accounting, tax and HR needs together in an agreed way of working.", kk: "Ағымдағы есеп, салық және кадр міндеттерін келісілген жұмыс форматына біріктіруді талқылау." },
    "03 / ИНДИВИДУАЛЬНО": { en: "03 / TAILORED", kk: "03 / ЖЕКЕ ШЕШІМ" },
    "Пакет под задачи компании": { en: "A package for your needs", kk: "Компания міндеттеріне арналған пакет" },
    "Сформировать перечень работ с учётом масштаба, процессов и приоритетов вашей компании.": { en: "Define a scope of work that reflects your company’s scale, processes and priorities.", kk: "Компанияңыздың көлемін, үдерістерін және басымдықтарын ескеріп, жұмыс тізімін анықтау." },
    "04 / КОМБИНАЦИЯ": { en: "04 / COMBINED SERVICES", kk: "04 / БІРІКТІРІЛГЕН ҚЫЗМЕТТЕР" },
    "Несколько направлений": { en: "Multiple services", kk: "Бірнеше бағыт" },
    "Обсудить сочетание услуг, если задачи бизнеса затрагивают несколько процессов.": { en: "Discuss combining services when business needs span several processes.", kk: "Бизнес міндеттері бірнеше үдеріске қатысты болса, қызметтерді біріктіруді талқылау." },
    "05 / ФОКУС": { en: "05 / FOCUSED ADVICE", kk: "05 / НАҚТЫ МӘСЕЛЕ" },
    "Консультация по вопросу": { en: "Consultation on one topic", kk: "Бір мәселе бойынша кеңес" },
    "Сосредоточиться на одном конкретном запросе и заранее согласовать тему разговора.": { en: "Focus on one specific question and agree on the topic in advance.", kk: "Бір нақты сұранысқа назар аударып, әңгіме тақырыбын алдын ала келісу." },
    "06 / ПРИОРИТЕТЫ": { en: "06 / PRIORITIES", kk: "06 / БАСЫМДЫҚТАР" },
    "План в рамках бюджета": { en: "A plan within your budget", kk: "Бюджет шегіндегі жоспар" },
    "Обсудить приоритетные задачи и доступный объём поддержки. Возможный состав работ согласуем отдельно.": { en: "Discuss your priorities and the support available within your budget. We will agree the scope separately.", kk: "Басым міндеттер мен қолжетімді қолдау көлемін талқылау. Жұмыс құрамын бөлек келісеміз." },
    "Вникаем в контекст.": { en: "We understand your context.", kk: "Жағдайыңызды түсінеміз." },
    "Объясняем по делу.": { en: "We explain what matters.", kk: "Маңыздысын түсіндіреміз." },
    "Уважение к вашему делу —": { en: "Respect for your business", kk: "Сіздің ісіңізге құрмет" },
    "в каждом шаге.": { en: "at every step.", kk: "әр қадамда." },
    "Хорошее сотрудничество начинается с диалога.": { en: "Good collaboration starts with a conversation.", kk: "Жақсы ынтымақтастық диалогтан басталады." },
    "Мы внимательно уточняем задачу, заранее проговариваем условия и держим коммуникацию понятной.": { en: "We clarify your needs, discuss terms in advance and keep communication clear.", kk: "Міндетті мұқият нақтылап, шарттарды алдын ала талқылап, байланысты түсінікті жүргіземіз." },
    "Слушаем и уточняем, что важно именно вам.": { en: "We listen and clarify what matters to you.", kk: "Сіз үшін маңызды нәрсені тыңдап, нақтылаймыз." },
    "Объясняем ход работы простым языком.": { en: "We explain the work in plain language.", kk: "Жұмыс барысын қарапайым тілмен түсіндіреміз." },
    "Согласуем объём, сроки и формат до старта.": { en: "We agree on scope, timing and format before starting.", kk: "Бастамас бұрын көлемін, мерзімін және форматын келісеміз." },
    "Сообщаем статус и следующие действия.": { en: "We keep you updated on progress and next steps.", kk: "Жұмыс барысы мен келесі қадамдар туралы хабарлап отырамыз." },
    "05 / ЭТАПЫ РАБОТЫ": { en: "05 / HOW WE WORK", kk: "05 / ЖҰМЫС КЕЗЕҢДЕРІ" },
    "От заявки к решению —": { en: "From inquiry to solution,", kk: "Өтінімнен шешімге дейін —" },
    "понятно и последовательно.": { en: "clear and step by step.", kk: "түсінікті әрі жүйелі." },
    "До начала сотрудничества мы уточняем запрос и согласуем все основные условия.": { en: "Before we begin, we clarify your needs and agree on the key terms.", kk: "Ынтымақтастықты бастамас бұрын сұранысты нақтылап, негізгі шарттарды келісеміз." },
    "Заявка": { en: "Inquiry", kk: "Өтінім" },
    "Вы описываете вопрос через форму или связываетесь с нами напрямую.": { en: "Describe your question in the form or contact us directly.", kk: "Сұрағыңызды формада сипаттаңыз немесе бізге тікелей хабарласыңыз." },
    "Консультация": { en: "Consultation", kk: "Кеңес" },
    "Уточняем потребности, особенности компании и детали задачи.": { en: "We clarify your needs, company specifics and task details.", kk: "Қажеттіліктерді, компания ерекшеліктерін және міндеттің мән-жайын нақтылаймыз." },
    "Предложение": { en: "Proposal", kk: "Ұсыныс" },
    "Подбираем возможный формат, обсуждаем состав и условия работ.": { en: "We suggest a suitable format and discuss scope and terms.", kk: "Ыңғайлы формат ұсынып, жұмыс көлемі мен шарттарын талқылаймыз." },
    "Сотрудничество": { en: "Collaboration", kk: "Ынтымақтастық" },
    "Подтверждаем договорённости и начинаем согласованную работу.": { en: "We confirm the agreement and begin the agreed work.", kk: "Келісімдерді бекітіп, келісілген жұмысты бастаймыз." },
    "Результат": { en: "Delivery", kk: "Нәтиже" },
    "Предоставляем согласованную услугу и остаёмся на связи по дальнейшим вопросам.": { en: "We deliver the agreed service and remain available for follow-up questions.", kk: "Келісілген қызметті көрсетіп, кейінгі сұрақтар бойынша байланыста боламыз." },
    "06 / ПРИМЕРЫ ЗАПРОСОВ": { en: "06 / EXAMPLE NEEDS", kk: "06 / СҰРАНЫС МЫСАЛДАРЫ" },
    "С какими задачами": { en: "What businesses", kk: "Бизнес қандай" },
    "обращаются.": { en: "clients bring to us.", kk: "міндеттермен жүгінеді." },
    "Ниже приведены иллюстративные сценарии, а не реальные клиентские кейсы. Фактический объём работ зависит от конкретной ситуации.": { en: "These are illustrative scenarios, not actual client cases. The scope of work depends on each situation.", kk: "Төменде нақты клиенттік кейстер емес, мысал ретінде берілген жағдайлар көрсетілген. Жұмыс көлемі нақты жағдайға байланысты." },
    "УЧЁТ И ОТЧЁТНОСТЬ · ПРИМЕР": { en: "ACCOUNTING & REPORTING · EXAMPLE", kk: "ЕСЕП ЖӘНЕ ЕСЕПТІЛІК · МЫСАЛ" },
    "Систематизировать регулярные учётные задачи": { en: "Organize recurring accounting tasks", kk: "Тұрақты есеп міндеттерін жүйелеу" },
    "Уточнить текущий порядок, перечень нужных данных и удобный процесс обмена документами.": { en: "Clarify the current workflow, required information and a convenient document-sharing process.", kk: "Қолданыстағы тәртіпті, қажетті деректер тізімін және құжат алмасудың ыңғайлы үдерісін нақтылау." },
    "НАЛОГОВОЕ СОПРОВОЖДЕНИЕ · ПРИМЕР": { en: "TAX SUPPORT · EXAMPLE", kk: "САЛЫҚТЫҚ СҮЙЕМЕЛДЕУ · МЫСАЛ" },
    "Разобраться в конкретном налоговом вопросе": { en: "Resolve a specific tax question", kk: "Нақты салық мәселесін түсіну" },
    "Обсудить исходные документы, уточнить предмет обращения и согласовать возможные дальнейшие действия.": { en: "Review source documents, clarify the question and agree on possible next steps.", kk: "Бастапқы құжаттарды қарап, мәселені нақтылап, ықтимал келесі әрекеттерді келісу." },
    "КАДРОВЫЕ ДОКУМЕНТЫ · ПРИМЕР": { en: "HR DOCUMENTS · EXAMPLE", kk: "КАДРЛЫҚ ҚҰЖАТТАР · МЫСАЛ" },
    "Привести в порядок кадровый процесс": { en: "Put an HR process in order", kk: "Кадр үдерісін ретке келтіру" },
    "Определить, какие документы и сведения нужны, и согласовать подход к кадровому делопроизводству.": { en: "Identify the required documents and information, and agree on an approach to HR administration.", kk: "Қажетті құжаттар мен мәліметтерді анықтап, кадрлық құжат айналымы тәсілін келісу." },
    "Репутация начинается": { en: "Trust begins", kk: "Бедел сенімнен" },
    "с доверия.": { en: "with trust.", kk: "басталады." },
    "Мы не публикуем вымышленные отзывы или слова от имени клиентов. Когда появятся отзывы, одобренные авторами для публикации, этот раздел можно будет дополнить.": { en: "We do not publish invented testimonials or statements on behalf of clients. This section can be updated when authors approve reviews for publication.", kk: "Клиенттердің атынан ойдан шығарылған пікірлерді жарияламаймыз. Авторлар жариялауға келісім берген пікірлер болғанда, бұл бөлімді толықтырамыз." },
    "Обсудить сотрудничество": { en: "Discuss working together", kk: "Ынтымақтастықты талқылау" },
    "07 / FAQ": { en: "07 / FAQ", kk: "07 / ЖИІ ҚОЙЫЛАТЫН СҰРАҚТАР" },
    "Частые": { en: "Frequently asked", kk: "Жиі қойылатын" },
    "вопросы.": { en: "questions.", kk: "сұрақтар." },
    "Не нашли нужную информацию? Напишите нам — обсудим вашу ситуацию.": { en: "Could not find what you need? Contact us and we will discuss your situation.", kk: "Қажетті ақпаратты таппадыңыз ба? Жазыңыз — жағдайыңызды талқылаймыз." },
    "Задать вопрос": { en: "Ask a question", kk: "Сұрақ қою" },
    "Какие услуги оказывает GYG ACADEMY?": { en: "What services does GYG ACADEMY provide?", kk: "GYG ACADEMY қандай қызметтер көрсетеді?" },
    "Бухгалтерский учёт, налоговое сопровождение, кадровое делопроизводство и консультации для бизнеса.": { en: "Accounting, tax support, HR administration and business consulting.", kk: "Бухгалтерлік есеп, салықтық сүйемелдеу, кадрлық құжат айналымы және бизнес кеңестері." },
    "Можно обратиться по одному вопросу?": { en: "Can I contact you about a single question?", kk: "Бір ғана мәселе бойынша жүгінуге бола ма?" },
    "Да. Опишите конкретную задачу — мы обсудим, входит ли она в наши направления и какой формат может подойти.": { en: "Yes. Describe your need and we will discuss whether it fits our services and which format may work.", kk: "Иә. Міндетіңізді сипаттаңыз — оның қызмет бағыттарымызға сәйкестігін және қолайлы форматын талқылаймыз." },
    "Как определяется стоимость?": { en: "How are fees determined?", kk: "Құны қалай анықталады?" },
    "Стоимость зависит от состава и объёма работ. Условия обсуждаются до начала сотрудничества.": { en: "Fees depend on the scope and volume of work. Terms are discussed before we begin.", kk: "Құны жұмыс құрамы мен көлеміне байланысты. Шарттар ынтымақтастық басталғанға дейін талқыланады." },
    "Что нужно подготовить к первой консультации?": { en: "What should I prepare for the first consultation?", kk: "Алғашқы кеңеске не дайындау керек?" },
    "Достаточно кратко описать вопрос. Если понадобятся документы или дополнительные сведения, мы подскажем это при обсуждении.": { en: "A brief description of your question is enough. We will let you know if documents or other information are needed.", kk: "Сұрақты қысқаша сипаттау жеткілікті. Құжаттар не қосымша мәліметтер қажет болса, талқылау кезінде айтамыз." },
    "Можно ли заказать несколько услуг?": { en: "Can I request several services?", kk: "Бірнеше қызметке тапсырыс беруге бола ма?" },
    "Можно обсудить сочетание бухгалтерских, налоговых и кадровых задач. Возможный состав сопровождения согласуется индивидуально.": { en: "We can discuss a combination of accounting, tax and HR needs. The support scope is agreed individually.", kk: "Бухгалтерлік, салықтық және кадрлық міндеттерді біріктіруді талқылауға болады. Сүйемелдеу құрамы жеке келісіледі." },
    "Вы работаете дистанционно?": { en: "Do you work remotely?", kk: "Қашықтан жұмыс істейсіздер ме?" },
    "Формат взаимодействия уточняется при обращении с учётом задачи и удобного способа коммуникации.": { en: "We agree on the way of working based on your needs and preferred communication method.", kk: "Өзара жұмыс форматын міндет пен ыңғайлы байланыс тәсіліне қарай келісеміз." },
    "08 / КОНТАКТЫ": { en: "08 / CONTACT", kk: "08 / БАЙЛАНЫС" },
    "Не знаете, с чего начать?": { en: "Not sure where to start?", kk: "Неден бастарыңызды білмейсіз бе?" },
    "Давайте обсудим.": { en: "Let’s talk.", kk: "Талқылайық." },
    "Есть задача для бизнеса?": { en: "Have a business need?", kk: "Бизнес міндетіңіз бар ма?" },
    "Давайте": { en: "Let’s", kk: "Міндетіңізді" },
    "Расскажите о ней — мы уточним детали и обсудим возможные варианты решения.": { en: "Tell us about it. We will clarify the details and discuss possible solutions.", kk: "Бізге айтыңыз — мән-жайды нақтылап, ықтимал шешімдерді талқылаймыз." },
    "НАПИСАТЬ В WHATSAPP": { en: "MESSAGE ON WHATSAPP", kk: "WHATSAPP-ҚА ЖАЗУ" },
    "Быстрая связь": { en: "Quick contact", kk: "Жылдам байланыс" },
    "Позвонить": { en: "Call", kk: "Қоңырау шалу" },
    "TO": { en: "TO", kk: "ӨСУГЕ" },
    "GROW": { en: "GROW", kk: "ӨСУ" },
    "Оставьте контакты и кратко опишите задачу. Мы свяжемся с вами, чтобы уточнить детали.": { en: "Leave your contact details and briefly describe your needs. We will get in touch to clarify the details.", kk: "Байланыс деректеріңізді қалдырып, міндетті қысқаша сипаттаңыз. Толық мәліметті нақтылау үшін хабарласамыз." },
    "Как к вам обращаться": { en: "Your name", kk: "Атыңыз" },
    "Ваше имя": { en: "Your name", kk: "Атыңыз" },
    "Номер телефона": { en: "Phone number", kk: "Телефон нөмірі" },
    "Электронная почта": { en: "Email address", kk: "Электрондық пошта" },
    "Название компании": { en: "Company name", kk: "Компания атауы" },
    "необязательно": { en: "optional", kk: "міндетті емес" },
    "Какая услуга вас интересует?": { en: "Which service are you interested in?", kk: "Қай қызмет сізді қызықтырады?" },
    "Другое": { en: "Other", kk: "Басқа" },
    "Нужен обратный звонок?": { en: "Would you like a call back?", kk: "Сізге қоңырау шалсын ба?" },
    "Да, перезвоните мне": { en: "Yes, call me back", kk: "Иә, маған қоңырау шалыңыз" },
    "Да, прошу перезвонить": { en: "Yes, please call me back", kk: "Иә, маған қайта қоңырау шалуыңызды сұраймын" },
    "Когда удобнее?": { en: "When is convenient?", kk: "Қай уақытта ыңғайлы?" },
    "В любое время": { en: "Any time", kk: "Кез келген уақытта" },
    "Любое время": { en: "Any time", kk: "Кез келген уақытта" },
    "Утром": { en: "Morning", kk: "Таңертең" },
    "Днём": { en: "Afternoon", kk: "Күндіз" },
    "Вечером": { en: "Evening", kk: "Кешке" },
    "Сообщение": { en: "Message", kk: "Хабарлама" },
    "Кратко опишите, чем мы можем помочь": { en: "Briefly tell us how we can help", kk: "Қалай көмектесе алатынымызды қысқаша жазыңыз" },
    "Не заполняйте это поле": { en: "Leave this field empty", kk: "Бұл өрісті толтырмаңыз" },
    "Новая заявка с сайта GYG ACADEMY": { en: "New inquiry from GYG ACADEMY website", kk: "GYG ACADEMY сайтынан жаңа өтінім" },
    "Отправить заявку": { en: "Send inquiry", kk: "Өтінім жіберу" },
    "Отправляя форму, вы соглашаетесь на обработку данных для ответа на обращение.": { en: "By submitting this form, you agree to the processing of your data so we can respond to your inquiry.", kk: "Форманы жіберу арқылы өтінішіңізге жауап беру үшін деректеріңізді өңдеуге келісесіз." },
    "Связаться с GYG ACADEMY": { en: "Contact GYG ACADEMY", kk: "GYG ACADEMY-пен байланысу" },
    "Давайте обсудим её.": { en: "Let’s discuss it.", kk: "Талқылайық." },
    "Обсудить учётную задачу": { en: "Discuss an accounting need", kk: "Есеп міндетін талқылау" },
    "Обсудить налоговый вопрос": { en: "Discuss a tax question", kk: "Салық мәселесін талқылау" },
    "Обсудить кадровые документы": { en: "Discuss HR documents", kk: "Кадрлық құжаттарды талқылау" },
    "Есть задача для бизнеса?<br>Давайте": { en: "Have a business need?<br>Let’s", kk: "Бизнес міндетіңіз бар ма?<br>" },
    "обсудим её.": { en: "discuss it.", kk: "талқылайық." },
    "Связаться с нами": { en: "Contact us", kk: "Бізбен байланысу" },
    "Профессиональные решения": { en: "Professional solutions", kk: "Кәсіби шешімдер" },
    "НАВЕРХ": { en: "BACK TO TOP", kk: "ЖОҒАРЫҒА" },
    "КАЗАХСТАН · БИЗНЕС-СОПРОВОЖДЕНИЕ": { en: "KAZAKHSTAN · BUSINESS SUPPORT", kk: "ҚАЗАҚСТАН · БИЗНЕСТІ СҮЙЕМЕЛДЕУ" },
    "СВЯЗАТЬСЯ С НАМИ ↗": { en: "CONTACT US ↗", kk: "БІЗБЕН БАЙЛАНЫСУ ↗" },
    "Написать в WhatsApp GYG ACADEMY по номеру +7 (707) 588-55-77": { en: "Message GYG ACADEMY on WhatsApp at +7 (707) 588-55-77", kk: "+7 (707) 588-55-77 нөмірі бойынша GYG ACADEMY-ке WhatsApp арқылы жазу" },
    "Наводим порядок в цифрах, документах и процессах, чтобы вы могли сосредоточиться на росте.": { en: "We bring order to your numbers, documents and processes so you can focus on growth.", kk: "Сіз өсуге назар аудара алуыңыз үшін сандарды, құжаттар мен процестерді ретке келтіреміз." },
    "Здравствуйте! Хочу получить консультацию GYG ACADEMY.": { en: "Hello! I would like a consultation with GYG ACADEMY.", kk: "Сәлеметсіз бе! GYG ACADEMY-тен кеңес алғым келеді." },
    "Отправляя форму, вы соглашаетесь на": { en: "By sending the form, you agree to the", kk: "Форманы жібере отырып, сіз" },
    "обработку персональных данных": { en: "processing of your personal data", kk: "дербес деректеріңізді өңдеуге келісесіз" },
    "Навигация": { en: "Navigation", kk: "Навигация" },
    "Политика конфиденциальности": { en: "Privacy policy", kk: "Құпиялылық саясаты" },
    "Остановить видео": { en: "Pause video", kk: "Бейнені тоқтату" },
    "Воспроизвести видео": { en: "Play video", kk: "Бейнені ойнату" },
    "Специалист проверяет документы и расчёты на калькуляторе": { en: "A specialist checks documents and calculations", kk: "Маман құжаттар мен есептеулерді тексеруде" },
    "Калькулятор и ноутбук на рабочем столе бухгалтера": { en: "A calculator and laptop on an accountant's desk", kk: "Бухгалтер үстеліндегі калькулятор мен ноутбук" },
    "Рукопожатие на встрече с сотрудником": { en: "A handshake at a meeting with an employee", kk: "Қызметкермен кездесудегі қол алысу" },
    "Обсуждение задачи на деловой встрече": { en: "Discussing a task at a business meeting", kk: "Іскерлік кездесуде міндетті талқылау" },
    "Партнёры пожимают руки после договорённости": { en: "Partners shake hands after reaching an agreement", kk: "Серіктестер келісімнен кейін қол алысуда" },
    "Работаем для бизнеса": { en: "Working for businesses", kk: "Бизнес үшін жұмыс істейміз" },
    "в Казахстане.": { en: "in Kazakhstan.", kk: "Қазақстанда." },
    "рейтинг в 2ГИС · 88 оценок": { en: "2GIS rating · 88 ratings", kk: "2ГИС рейтингі · 88 баға" },
    "Наш офис": { en: "Our office", kk: "Біздің кеңсе" },
    "Карта: офис GYG ACADEMY в Шымкенте": { en: "Map: GYG ACADEMY office in Shymkent", kk: "Карта: GYG ACADEMY-тің Шымкенттегі кеңсесі" },
    "ИП «GYG ACADEMY»": { en: "Sole proprietor GYG ACADEMY", kk: "ЖК «GYG ACADEMY»" },
    "Открыть в 2ГИС": { en: "Open in 2GIS", kk: "2ГИС-те ашу" },
    "Карта 2ГИС: офис GYG ACADEMY в Шымкенте": { en: "2GIS map: GYG ACADEMY office in Shymkent", kk: "2ГИС картасы: GYG ACADEMY-тің Шымкенттегі кеңсесі" },
    "Написать нам": { en: "Message us", kk: "Бізге жазыңыз" },
    "Автор:": { en: "Author:", kk: "Авторы:" },
    "Абдумажитов Мадияр": { en: "Madiyar Abdumazhitov", kk: "Абдумажитов Мадияр" },
    "Нажмите, чтобы продолжить": { en: "Click to continue", kk: "Жалғастыру үшін басыңыз" },
    "НАПРАВЛЕНИЯ": { en: "SERVICES", kk: "ҚЫЗМЕТ БАҒЫТТАРЫ" },
    "ПРЕИМУЩЕСТВА": { en: "WHY CLIENTS CHOOSE US", kk: "АРТЫҚШЫЛЫҚТАРЫМЫЗ" },
    "ФОРМАТЫ СОТРУДНИЧЕСТВА": { en: "WAYS TO WORK TOGETHER", kk: "ЫНТЫМАҚТАСТЫҚ ТҮРЛЕРІ" },
    "СТАРТ": { en: "FIRST STEP", kk: "БАСТАУ" },
    "ПОДДЕРЖКА": { en: "ONGOING SUPPORT", kk: "ТҰРАҚТЫ ҚОЛДАУ" },
    "ИНДИВИДУАЛЬНО": { en: "TAILORED", kk: "ЖЕКЕ ШЕШІМ" },
    "КОМБИНАЦИЯ": { en: "COMBINED SERVICES", kk: "БІРІКТІРІЛГЕН ҚЫЗМЕТТЕР" },
    "ФОКУС": { en: "FOCUSED ADVICE", kk: "НАҚТЫ МӘСЕЛЕ" },
    "ПРИОРИТЕТЫ": { en: "PRIORITIES", kk: "БАСЫМДЫҚТАР" },
    "ЭТАПЫ РАБОТЫ": { en: "HOW WE WORK", kk: "ЖҰМЫС КЕЗЕҢДЕРІ" },
    "ПРИМЕРЫ ЗАПРОСОВ": { en: "EXAMPLE NEEDS", kk: "СҰРАНЫС МЫСАЛДАРЫ" },
    "КОНТАКТЫ": { en: "CONTACT", kk: "БАЙЛАНЫС" },
    "Помогаем бизнесу расти.": { en: "We help businesses grow.", kk: "Бизнестің өсуіне көмектесеміз." },
    "Создаём решения для будущего.": { en: "We build solutions for the future.", kk: "Болашаққа арналған шешімдер жасаймыз." },
    "GYG Academy — профессиональные консалтинговые решения для компаний, которые стремятся развиваться, оптимизировать процессы и достигать новых результатов.": { en: "GYG Academy provides professional consulting for companies that want to grow, streamline their processes and reach new results.", kk: "GYG Academy — дамуға, процестерді оңтайландыруға және жаңа нәтижелерге жетуге ұмтылатын компанияларға арналған кәсіби консалтингтік шешімдер." },
    "Помогаем находить эффективные решения для развития и управления вашим бизнесом.": { en: "We help you find effective solutions for growing and managing your business.", kk: "Бизнесіңізді дамыту мен басқарудың тиімді шешімдерін табуға көмектесеміз." },
    "Консультируем по налоговым вопросам и помогаем разобраться в налоговых обязательствах компании.": { en: "We advise on tax matters and help you understand your company's tax obligations.", kk: "Салық мәселелері бойынша кеңес береміз және компанияның салықтық міндеттемелерін түсінуге көмектесеміз." },
    "Бизнес-консалтинг": { en: "Business consulting", kk: "Бизнес-консалтинг" },
    "Помогаем компаниям находить точки роста, улучшать процессы и принимать эффективные управленческие решения.": { en: "We help companies find growth points, improve processes and make sound management decisions.", kk: "Компанияларға өсу нүктелерін табуға, процестерді жақсартуға және тиімді басқару шешімдерін қабылдауға көмектесеміз." },
    "Предыдущая услуга": { en: "Previous service", kk: "Алдыңғы қызмет" },
    "Следующая услуга": { en: "Next service", kk: "Келесі қызмет" },
    "Прокрутить к услугам": { en: "Scroll to services", kk: "Қызметтерге өту" },
    "Стартовый": { en: "Starter", kk: "Бастапқы" },
    "Стандарт": { en: "Standard", kk: "Стандарт" },
    "Бизнес": { en: "Business", kk: "Бизнес" },
    "Прайм": { en: "Prime", kk: "Прайм" },
    "Синергия": { en: "Synergy", kk: "Синергия" },
    "Альянс": { en: "Alliance", kk: "Альянс" },
    "Бухгалтерский и налоговый учёт": { en: "Accounting and tax records", kk: "Бухгалтерлік және салықтық есеп" },
    "Личный кабинет и интернет-банкинг 24/7": { en: "Client portal and online banking 24/7", kk: "Жеке кабинет және интернет-банкинг 24/7" },
    "Налоговый и экономический консалтинг": { en: "Tax and economic consulting", kk: "Салықтық және экономикалық консалтинг" },
    "Курьер по Шымкенту": { en: "Courier within Shymkent", kk: "Шымкент бойынша курьер" },
    "Управленческий анализ": { en: "Management analysis", kk: "Басқарушылық талдау" },
    "Группа связанных компаний": { en: "Group of related companies", kk: "Байланысты компаниялар тобы" },
    "До 15 часов консалтинга": { en: "Up to 15 hours of consulting", kk: "15 сағатқа дейін консалтинг" },
    "Группа компаний с ВЭД": { en: "Group of companies with foreign trade", kk: "СЭҚ жүргізетін компаниялар тобы" },
    "Импорт, экспорт, ЭСФ и СНТ": { en: "Import, export, e-invoices (ESF) and SNT", kk: "Импорт, экспорт, ЭШФ және СНТ" },
    "Приоритетная поддержка": { en: "Priority support", kk: "Басым қолдау" },
    "в месяц": { en: "per month", kk: "айына" },
    "Популярный": { en: "Popular", kk: "Танымал" },
    "Обсудить тариф": { en: "Discuss this plan", kk: "Тарифті талқылау" },
    "ТАРИФЫ": { en: "PRICING", kk: "ТАРИФТЕР" },
    "Тарифы": { en: "Pricing", kk: "Тарифтер" },
    "Масштабируйте поддержку": { en: "Scale your support", kk: "Қолдауды бизнесіңізбен" },
    "вместе с бизнесом.": { en: "together with your business.", kk: "бірге кеңейтіңіз." },
    "Точная стоимость зависит от объёма операций. Подберём состав услуг после короткой консультации.": { en: "The exact price depends on the volume of operations. We will put together the right set of services after a short consultation.", kk: "Нақты құны операциялар көлеміне байланысты. Қысқа кеңестен кейін қызметтер құрамын таңдаймыз." },
    "Здравствуйте! Хочу обсудить тариф:": { en: "Hello! I would like to discuss the plan:", kk: "Сәлеметсіз бе! Тарифті талқылағым келеді:" },
    "Предыдущий тариф": { en: "Previous plan", kk: "Алдыңғы тариф" },
    "Следующий тариф": { en: "Next plan", kk: "Келесі тариф" },
    "До 30 документов": { en: "Up to 30 documents", kk: "30 құжатқа дейін" },
    "До 80 документов": { en: "Up to 80 documents", kk: "80 құжатқа дейін" },
    "До 100 документов": { en: "Up to 100 documents", kk: "100 құжатқа дейін" },
    "До 150 документов": { en: "Up to 150 documents", kk: "150 құжатқа дейін" },
    "До 300 документов": { en: "Up to 300 documents", kk: "300 құжатқа дейін" },
    "До 400 документов": { en: "Up to 400 documents", kk: "400 құжатқа дейін" },
    "Зарплата до 5 сотрудников": { en: "Payroll for up to 5 employees", kk: "5 қызметкерге дейін жалақы" },
    "Зарплата до 10 сотрудников": { en: "Payroll for up to 10 employees", kk: "10 қызметкерге дейін жалақы" },
    "Зарплата до 20 сотрудников": { en: "Payroll for up to 20 employees", kk: "20 қызметкерге дейін жалақы" },
    "Зарплата до 50 сотрудников": { en: "Payroll for up to 50 employees", kk: "50 қызметкерге дейін жалақы" },
    "Зарплата до 80 сотрудников": { en: "Payroll for up to 80 employees", kk: "80 қызметкерге дейін жалақы" },
    "Свяжитесь с нами": { en: "Contact us", kk: "Бізбен байланысыңыз" },
    "Выберите удобный способ связи": { en: "Choose how you would like to reach us", kk: "Ыңғайлы байланыс тәсілін таңдаңыз" },
    "Шымкент, ул. Жолдасбекова, 51": { en: "51 Zholdasbekov St., Shymkent", kk: "Шымкент, Жолдасбеков к-сі, 51" },
    "Сарыагаш, ул. Толе би, 25": { en: "25 Tole Bi St., Saryagash", kk: "Сарыағаш, Төле би к-сі, 25" },
    "Наши офисы": { en: "Our offices", kk: "Біздің кеңселеріміз" },
    "Главный офис": { en: "Head office", kk: "Бас кеңсе" },
    "Филиал": { en: "Branch", kk: "Филиал" },
    "Карта: офис GYG ACADEMY в Сарыагаше": { en: "Map: GYG ACADEMY office in Saryagash", kk: "Карта: GYG ACADEMY-тің Сарыағаштағы кеңсесі" },
    "Финотчётность": { en: "Reporting", kk: "Есептілік" },
    "Финансовая отчётность": { en: "Financial reporting", kk: "Қаржылық есептілік" },
    "Готовим годовую финансовую отчётность компании и помогаем вовремя её сдать.": { en: "We prepare your company's annual financial statements and help you file them on time.", kk: "Компанияның жылдық қаржылық есептілігін дайындаймыз және оны уақытында тапсыруға көмектесеміз." },
    "Графики и показатели финансовой отчётности на экране ноутбука": { en: "Financial report charts and figures on a laptop screen", kk: "Ноутбук экранындағы қаржылық есептілік графиктері мен көрсеткіштері" },
    "ПОЧЕМУ ИМЕННО МЫ": { en: "WHY US", kk: "НЕГЕ ДӘЛ БІЗ" },
    "Почему выбирают": { en: "Why clients choose", kk: "Неге" },
    "Берём на себя учёт и отчётность, чтобы вы занимались развитием бизнеса.": { en: "We take care of accounting and reporting so you can focus on growing your business.", kk: "Бизнесті дамытумен айналысуыңыз үшін есеп пен есептілікті өз мойнымызға аламыз." },
    "Два офиса": { en: "Two offices", kk: "Екі кеңсе" },
    "Встречаемся лично в Шымкенте и Сарыагаше, остальные вопросы решаем онлайн.": { en: "We meet in person in Shymkent and Saryagash and handle everything else online.", kk: "Шымкент пен Сарыағашта жеке кездесеміз, қалған мәселелерді онлайн шешеміз." },
    "Всё в одном месте": { en: "Everything in one place", kk: "Барлығы бір жерде" },
    "Бухгалтерия, налоги, кадры, финансовая отчётность и консалтинг — без поиска разных подрядчиков.": { en: "Accounting, tax, HR, financial reporting and consulting — no need to look for different contractors.", kk: "Бухгалтерия, салықтар, кадрлар, қаржылық есептілік және консалтинг — әртүрлі мердігер іздеудің қажеті жоқ." },
    "По законодательству РК": { en: "In line with Kazakh law", kk: "ҚР заңнамасы бойынша" },
    "Работаем по действующим требованиям и следим за изменениями в налоговом и трудовом законодательстве.": { en: "We work to current requirements and follow changes in tax and labour law.", kk: "Қолданыстағы талаптар бойынша жұмыс істейміз және салық пен еңбек заңнамасындағы өзгерістерді қадағалаймыз." },
    "Сроки под контролем": { en: "Deadlines under control", kk: "Мерзімдер бақылауда" },
    "Ведём календарь отчётности и платежей, чтобы ничего не сдавалось в последний день.": { en: "We keep a calendar of filings and payments so nothing is left to the last day.", kk: "Ештеңе соңғы күнге қалмауы үшін есептілік пен төлемдер күнтізбесін жүргіземіз." },
    "Объём работ и стоимость согласуем до начала сотрудничества — без скрытых платежей.": { en: "We agree the scope and price before we start — no hidden fees.", kk: "Жұмыс көлемі мен құнын ынтымақтастық басталғанға дейін келісеміз — жасырын төлемсіз." },
    "Всегда на связи": { en: "Always in touch", kk: "Әрқашан байланыста" },
    "WhatsApp, телефон и почта. Общаемся на русском и казахском языках.": { en: "WhatsApp, phone and e-mail. We speak Russian and Kazakh.", kk: "WhatsApp, телефон және пошта. Орыс және қазақ тілдерінде сөйлесеміз." },
    "GYG ACADEMY — бухгалтерский и налоговый учёт, кадровое делопроизводство, финансовая отчётность и бизнес-консалтинг для компаний и ИП в Казахстане.": { en: "GYG ACADEMY — accounting and tax, HR administration, financial reporting and business consulting for companies and sole proprietors in Kazakhstan.", kk: "GYG ACADEMY — Қазақстандағы компаниялар мен ЖК үшін бухгалтерлік және салықтық есеп, кадрлық іс жүргізу, қаржылық есептілік және бизнес-консалтинг." },
    "GYG Academy — учёт, налоги и отчётность для бизнеса": { en: "GYG Academy — accounting, tax and reporting for business", kk: "GYG Academy — бизнеске арналған есеп, салық және есептілік" },
    "Ведём учёт, налоги, кадры и финансовую отчётность компаний и ИП в Казахстане — точно и в срок.": { en: "We handle accounting, tax, HR and financial reporting for companies and sole proprietors in Kazakhstan — accurately and on time.", kk: "Қазақстандағы компаниялар мен ЖК-ның есебін, салығын, кадрларын және қаржылық есептілігін жүргіземіз — нақты әрі уақытында." },
    "GYG ACADEMY — бухгалтерия и налоги для бизнеса в Казахстане": { en: "GYG ACADEMY — accounting and tax for business in Kazakhstan", kk: "GYG ACADEMY — Қазақстандағы бизнеске арналған бухгалтерия және салық" },
    "Финансовый порядок": { en: "Financial clarity", kk: "Қаржылық тәртіп —" },
    "Войти на сайт": { en: "Enter the site", kk: "Сайтқа кіру" },
    "Порядок в учёте.": { en: "Order in your accounts.", kk: "Есепте — тәртіп." },
    "Уверенность в каждом решении.": { en: "Confidence in every decision.", kk: "Әр шешімде — сенімділік." },
    "GYG ACADEMY ведёт бухгалтерский и налоговый учёт, кадровое делопроизводство и финансовую отчётность компаний и ИП Казахстана — точно, в срок и в соответствии с законодательством РК.": { en: "GYG ACADEMY handles accounting and tax, HR administration and financial reporting for companies and sole proprietors in Kazakhstan — accurately, on time and in line with Kazakh law.", kk: "GYG ACADEMY Қазақстандағы компаниялар мен ЖК-ның бухгалтерлік және салықтық есебін, кадрлық іс жүргізуін және қаржылық есептілігін жүргізеді — нақты, уақытында және ҚР заңнамасына сәйкес." },
    "Мы берём учёт на себя —": { en: "We take care of the books —", kk: "Есепті біз жүргіземіз —" },
    "вы растёте.": { en: "you grow.", kk: "сіз өсесіз." },
    "GYG ACADEMY — бухгалтерская и консалтинговая компания из Шымкента.": { en: "GYG ACADEMY is an accounting and consulting firm based in Shymkent.", kk: "GYG ACADEMY — Шымкенттегі бухгалтерлік және консалтингтік компания." },
    "Сопровождаем компании и индивидуальных предпринимателей по всему Казахстану: ведём учёт, рассчитываем налоги, оформляем кадровые документы и готовим отчётность.": { en: "We support companies and sole proprietors across Kazakhstan: we keep the books, calculate taxes, handle HR documents and prepare reports.", kk: "Қазақстан бойынша компаниялар мен жеке кәсіпкерлерді сүйемелдейміз: есеп жүргіземіз, салықтарды есептейміз, кадрлық құжаттарды рәсімдейміз және есептілік дайындаймыз." },
    "Работа начинается с короткой диагностики: изучаем состояние учёта, фиксируем задачи и закрепляем ответственность в договоре. Вы точно знаете, что, когда и кем будет сделано.": { en: "Work starts with a short review: we assess your books, list the tasks and set responsibilities in the contract. You know exactly what will be done, when and by whom.", kk: "Жұмыс қысқа диагностикадан басталады: есептің жағдайын зерделеп, міндеттерді белгілейміз және жауапкершілікті шартта бекітеміз. Не, қашан және кім орындайтынын нақты білесіз." },
    "Учёт, налоги и кадры": { en: "Accounting, tax and HR", kk: "Есеп, салық және кадрлар" },
    "в одних надёжных руках": { en: "in one pair of reliable hands", kk: "бір сенімді қолда" },
    "НАША МИССИЯ": { en: "OUR MISSION", kk: "БІЗДІҢ МИССИЯ" },
    "Освободить вас от рутины и дать уверенность в цифрах.": { en: "To free you from routine and give you confidence in your numbers.", kk: "Сізді күнделікті жұмыстан босатып, сандарға сенімділік беру." },
    "Берём на себя учёт, отчётность и документы, объясняем каждый шаг простым языком и заранее предупреждаем о рисках.": { en: "We take over the books, reporting and paperwork, explain every step in plain language and flag risks in advance.", kk: "Есепті, есептілікті және құжаттарды өз мойнымызға аламыз, әр қадамды қарапайым тілмен түсіндіріп, тәуекелдер туралы алдын ала ескертеміз." },
    "Начать сотрудничество": { en: "Start working together", kk: "Ынтымақтастықты бастау" },
    "Проверяем каждую цифру и документ.": { en: "We check every figure and document.", kk: "Әр сан мен құжатты тексереміз." },
    "Понятные условия и отчёт о проделанной работе.": { en: "Clear terms and reports on the work done.", kk: "Түсінікті шарттар және атқарылған жұмыс туралы есеп." },
    "Работаем на результат вашего бизнеса.": { en: "We work for your business results.", kk: "Бизнесіңіздің нәтижесі үшін жұмыс істейміз." },
    "УСЛУГИ": { en: "SERVICES", kk: "ҚЫЗМЕТТЕР" },
    "Полный цикл финансового сопровождения — от первичных документов до годовой отчётности.": { en: "Full-cycle financial support — from source documents to annual reports.", kk: "Толық циклді қаржылық сүйемелдеу — бастапқы құжаттардан жылдық есептілікке дейін." },
    "Ведём учёт по первичным документам, закрываем периоды и сдаём отчётность без опозданий.": { en: "We keep the books from source documents, close periods and file reports on time.", kk: "Бастапқы құжаттар бойынша есеп жүргізіп, кезеңдерді жабамыз және есептілікті кешіктірмей тапсырамыз." },
    "Рассчитываем налоги, готовим декларации и сопровождаем компанию во взаимодействии с налоговыми органами.": { en: "We calculate taxes, prepare returns and support your company in dealings with the tax authorities.", kk: "Салықтарды есептеп, декларациялар дайындаймыз және компанияны салық органдарымен қарым-қатынаста сүйемелдейміз." },
    "Оформляем приём, перевод и увольнение сотрудников и ведём кадровые документы по Трудовому кодексу РК.": { en: "We handle hiring, transfers and dismissals and keep HR records in line with the Labour Code of Kazakhstan.", kk: "Қызметкерлерді қабылдауды, ауыстыруды және жұмыстан босатуды рәсімдеп, кадрлық құжаттарды ҚР Еңбек кодексіне сәйкес жүргіземіз." },
    "Анализируем процессы и финансы, находим точки роста и помогаем принимать взвешенные управленческие решения.": { en: "We analyse processes and finances, find growth points and help you make sound management decisions.", kk: "Процестер мен қаржыны талдап, өсу нүктелерін табамыз және салмақты басқару шешімдерін қабылдауға көмектесеміз." },
    "Готовим годовую финансовую отчётность, сверяем показатели и сдаём её в установленные сроки.": { en: "We prepare annual financial statements, reconcile the figures and file them within the deadlines.", kk: "Жылдық қаржылық есептілікті дайындап, көрсеткіштерді салыстырамыз және белгіленген мерзімде тапсырамыз." },
    "Мы отвечаем за точность учёта, а вы — за развитие бизнеса.": { en: "We are responsible for accurate books, you focus on growing the business.", kk: "Есептің нақтылығына біз жауап береміз, ал сіз бизнесті дамытасыз." },
    "Принимаем клиентов в Шымкенте и Сарыагаше, а работаем со всем Казахстаном онлайн.": { en: "We meet clients in Shymkent and Saryagash and work with all of Kazakhstan online.", kk: "Клиенттерді Шымкент пен Сарыағашта қабылдаймыз, ал бүкіл Қазақстанмен онлайн жұмыс істейміз." },
    "Бухгалтерия, налоги, кадры, отчётность и консалтинг — один подрядчик и одна зона ответственности.": { en: "Accounting, tax, HR, reporting and consulting — one provider, one point of responsibility.", kk: "Бухгалтерия, салық, кадрлар, есептілік және консалтинг — бір мердігер, бір жауапкершілік." },
    "Работаем строго по действующему законодательству и отслеживаем изменения налоговых и трудовых норм.": { en: "We work strictly to current law and track changes in tax and labour rules.", kk: "Қолданыстағы заңнамаға қатаң сәйкес жұмыс істеп, салық және еңбек нормаларындағы өзгерістерді қадағалаймыз." },
    "Держим календарь отчётности и платежей под контролем, чтобы вы не рисковали штрафами.": { en: "We keep the filing and payment calendar under control so you are not exposed to penalties.", kk: "Айыппұл тәуекеліне бармауыңыз үшін есептілік пен төлемдер күнтізбесін бақылауда ұстаймыз." },
    "Фиксируем объём работ и стоимость в договоре до начала сотрудничества — без скрытых платежей.": { en: "We fix the scope and price in the contract before we start — no hidden fees.", kk: "Жұмыс көлемі мен құнын ынтымақтастық басталғанға дейін шартта бекітеміз — жасырын төлемсіз." },
    "Отвечаем в WhatsApp, по телефону и почте — на русском и казахском языках.": { en: "We reply on WhatsApp, by phone and e-mail — in Russian and Kazakh.", kk: "WhatsApp, телефон және пошта арқылы жауап береміз — орыс және қазақ тілдерінде." },
    "Глубоко в деталях.": { en: "Deep in the details.", kk: "Егжей-тегжейге терең." },
    "Ясно в выводах.": { en: "Clear in conclusions.", kk: "Қорытындыда айқын." },
    "НАШ ПОДХОД": { en: "OUR APPROACH", kk: "БІЗДІҢ ТӘСІЛ" },
    "Как мы работаем": { en: "How we work", kk: "Әр клиентпен" },
    "с каждым клиентом.": { en: "with every client.", kk: "қалай жұмыс істейміз." },
    "Надёжное сотрудничество строится на ясных договорённостях.": { en: "Reliable partnership is built on clear agreements.", kk: "Сенімді ынтымақтастық айқын келісімдерге негізделеді." },
    "Мы детально изучаем ваш бизнес, заранее фиксируем условия и регулярно сообщаем о ходе работ.": { en: "We study your business in detail, agree terms in advance and keep you regularly updated on progress.", kk: "Бизнесіңізді егжей-тегжейлі зерделеп, шарттарды алдын ала бекітеміз және жұмыс барысы туралы тұрақты хабардар етеміз." },
    "Подбираем решения под отрасль, масштаб и налоговый режим вашей компании.": { en: "We tailor solutions to your industry, scale and tax regime.", kk: "Шешімдерді компанияңыздың саласына, ауқымына және салық режиміне қарай таңдаймыз." },
    "Стоимость, этапы и сроки согласуем до начала работ и закрепляем в договоре.": { en: "Price, stages and deadlines are agreed before work starts and set in the contract.", kk: "Құнын, кезеңдері мен мерзімдерін жұмыс басталғанға дейін келісіп, шартта бекітеміз." },
    "Видим связь учёта, налогов и кадров, поэтому решения работают на бизнес целиком.": { en: "We see how accounting, tax and HR connect, so our solutions work for the whole business.", kk: "Есеп, салық және кадрлар арасындағы байланысты көреміз, сондықтан шешімдеріміз бүкіл бизнеске тиімді." },
    "Оперативно отвечаем через форму на сайте, по телефону или в WhatsApp.": { en: "We reply promptly via the website form, by phone or on WhatsApp.", kk: "Сайттағы форма, телефон немесе WhatsApp арқылы жедел жауап береміз." },
    "Пять шагов": { en: "Five steps", kk: "Қаржыдағы тәртіпке" },
    "к порядку в финансах.": { en: "to order in your finances.", kk: "бес қадам." },
    "Прозрачный процесс без сюрпризов: каждый этап согласуем с вами заранее.": { en: "A transparent process with no surprises: every stage is agreed with you in advance.", kk: "Тосын жағдайсыз ашық процесс: әр кезеңді сізбен алдын ала келісеміз." },
    "Оставляете заявку на сайте или пишете нам в WhatsApp.": { en: "You send an inquiry on the website or message us on WhatsApp.", kk: "Сайтта өтінім қалдырасыз немесе бізге WhatsApp-қа жазасыз." },
    "Изучаем вашу деятельность, состояние учёта и задачи.": { en: "We review your business, the state of your books and your needs.", kk: "Қызметіңізді, есептің жағдайын және міндеттеріңізді зерделейміз." },
    "Предлагаем формат работы, состав услуг и стоимость.": { en: "We propose a working format, the set of services and the price.", kk: "Жұмыс форматын, қызметтер құрамын және құнын ұсынамыз." },
    "Договор": { en: "Contract", kk: "Шарт" },
    "Подписываем договор и закрепляем сроки и ответственность.": { en: "We sign a contract that sets deadlines and responsibilities.", kk: "Шартқа қол қойып, мерзімдер мен жауапкершілікті бекітеміз." },
    "Ведём учёт и отчётность и регулярно сообщаем о результатах.": { en: "We keep your books and reports and update you regularly on results.", kk: "Есеп пен есептілікті жүргізіп, нәтижелер туралы тұрақты хабардар етеміз." },
    "Формат работы": { en: "A working format", kk: "Міндеттеріңізге сай" },
    "Выберите удобный формат — состав работ и стоимость согласуем индивидуально.": { en: "Choose the format that suits you — we agree the scope and price individually.", kk: "Ыңғайлы форматты таңдаңыз — жұмыс құрамы мен құнын жеке келісеміз." },
    "Разбираем ситуацию, отвечаем на вопросы и предлагаем план действий.": { en: "We review your situation, answer questions and propose an action plan.", kk: "Жағдайды талдап, сұрақтарға жауап береміз және іс-қимыл жоспарын ұсынамыз." },
    "Берём на себя учёт, налоги и кадры на постоянной основе по единому договору.": { en: "We take over accounting, tax and HR on an ongoing basis under a single contract.", kk: "Есепті, салықты және кадрларды бір шарт бойынша тұрақты негізде өз мойнымызға аламыз." },
    "Формируем набор услуг под масштаб, процессы и приоритеты вашей компании.": { en: "We build a set of services around your company's scale, processes and priorities.", kk: "Қызметтер жиынтығын компанияңыздың ауқымына, процестеріне және басымдықтарына қарай құрамыз." },
    "Объединяем нужные направления, когда задача затрагивает несколько процессов.": { en: "We combine the services you need when a task spans several processes.", kk: "Міндет бірнеше процесті қамтыса, қажетті бағыттарды біріктіреміз." },
    "Даём точный ответ на конкретный вопрос — тему согласуем заранее.": { en: "We give a precise answer to a specific question — the topic is agreed in advance.", kk: "Нақты сұраққа нақты жауап береміз — тақырыпты алдын ала келісеміз." },
    "Определяем приоритеты и подбираем объём поддержки в рамках вашего бюджета.": { en: "We set priorities and match the level of support to your budget.", kk: "Басымдықтарды анықтап, қолдау көлемін бюджетіңізге сай таңдаймыз." },
    "ТИПОВЫЕ ЗАДАЧИ": { en: "TYPICAL TASKS", kk: "ТИПТІК МІНДЕТТЕР" },
    "Задачи, которые": { en: "Tasks", kk: "Біз шешетін" },
    "мы решаем.": { en: "we solve.", kk: "міндеттер." },
    "Типовые ситуации по каждому направлению. Объём работ определяем после знакомства с вашим учётом.": { en: "Typical situations in each area. We define the scope after reviewing your books.", kk: "Әр бағыт бойынша типтік жағдайлар. Жұмыс көлемін есебіңізбен танысқаннан кейін анықтаймыз." },
    "УЧЁТ И ОТЧЁТНОСТЬ": { en: "ACCOUNTING & REPORTING", kk: "ЕСЕП ЖӘНЕ ЕСЕПТІЛІК" },
    "Навести порядок в текущем учёте": { en: "Put your current books in order", kk: "Ағымдағы есепті ретке келтіру" },
    "Систематизируем документы, восстанавливаем пропуски и настраиваем удобный обмен данными.": { en: "We organise documents, fill gaps and set up convenient data exchange.", kk: "Құжаттарды жүйелеп, олқылықтарды қалпына келтіреміз және ыңғайлы деректер алмасуын реттейміз." },
    "НАЛОГИ": { en: "TAX", kk: "САЛЫҚТАР" },
    "Решить вопрос с налоговой": { en: "Resolve a tax matter", kk: "Салық мәселесін шешу" },
    "Изучаем уведомление или запрос, готовим пояснения и сопровождаем до закрытия вопроса.": { en: "We review the notice or request, prepare explanations and support you until the matter is closed.", kk: "Хабарламаны немесе сұрауды зерделеп, түсініктемелер дайындаймыз және мәселе жабылғанша сүйемелдейміз." },
    "КАДРЫ": { en: "HR", kk: "КАДРЛАР" },
    "Выстроить кадровое делопроизводство": { en: "Set up HR administration", kk: "Кадрлық іс жүргізуді жолға қою" },
    "Проверяем документы сотрудников, готовим недостающие приказы и договоры и вводим единый порядок.": { en: "We check employee files, prepare missing orders and contracts and introduce one consistent procedure.", kk: "Қызметкерлер құжаттарын тексеріп, жетіспейтін бұйрықтар мен шарттарды дайындаймыз және бірыңғай тәртіп енгіземіз." },
    "Не нашли ответ? Напишите нам — проконсультируем по вашей ситуации.": { en: "Didn't find the answer? Message us and we will advise on your situation.", kk: "Жауап таппадыңыз ба? Бізге жазыңыз — жағдайыңыз бойынша кеңес береміз." },
    "Бухгалтерский и налоговый учёт, кадровое делопроизводство, финансовая отчётность и бизнес-консалтинг для компаний и ИП.": { en: "Accounting and tax, HR administration, financial reporting and business consulting for companies and sole proprietors.", kk: "Компаниялар мен ЖК үшін бухгалтерлік және салықтық есеп, кадрлық іс жүргізу, қаржылық есептілік және бизнес-консалтинг." },
    "Да. Разовая консультация — удобный способ познакомиться с нами и решить срочный вопрос.": { en: "Yes. A one-off consultation is a convenient way to get to know us and solve an urgent question.", kk: "Иә. Бір реттік кеңес — бізбен танысып, шұғыл мәселені шешудің ыңғайлы жолы." },
    "Стоимость зависит от объёма операций, количества сотрудников и налогового режима. Точную цену называем после короткой консультации.": { en: "The price depends on the volume of transactions, the number of employees and the tax regime. We give an exact price after a short consultation.", kk: "Құны операциялар көлеміне, қызметкерлер санына және салық режиміне байланысты. Нақты бағаны қысқа кеңестен кейін айтамыз." },
    "Достаточно описать вашу деятельность и вопрос. Если понадобятся документы, пришлём их список.": { en: "Just describe your business and your question. If documents are needed, we will send you the list.", kk: "Қызметіңіз бен сұрағыңызды сипаттау жеткілікті. Құжаттар қажет болса, тізімін жібереміз." },
    "Да. Учёт, налоги и кадры можно объединить в одном договоре — так проще контролировать работу.": { en: "Yes. Accounting, tax and HR can be combined in one contract — it is easier to manage.", kk: "Иә. Есепті, салықты және кадрларды бір шартқа біріктіруге болады — бақылау оңайырақ." },
    "Да. Документы принимаем онлайн, а при необходимости встречаемся в офисе в Шымкенте или Сарыагаше.": { en: "Yes. We accept documents online and, if needed, meet at our office in Shymkent or Saryagash.", kk: "Иә. Құжаттарды онлайн қабылдаймыз, қажет болса Шымкент немесе Сарыағаштағы кеңседе кездесеміз." },
    "Ваши финансы —": { en: "Your finances —", kk: "Қаржыңыз —" },
    "в надёжных руках.": { en: "in safe hands.", kk: "сенімді қолда." },
    "Готовы навести порядок": { en: "Ready to bring order", kk: "Қаржыңызды" },
    "в финансах?": { en: "to your finances?", kk: "ретке келтіруге дайынсыз ба?" },
    "Расскажите о своей задаче.": { en: "Tell us about your task.", kk: "Міндетіңіз туралы айтып беріңіз." },
    "Мы свяжемся с вами, уточним детали и предложим оптимальное решение.": { en: "We will contact you, clarify the details and propose the best solution.", kk: "Сізбен байланысып, мәліметтерді нақтылап, оңтайлы шешім ұсынамыз." },
    "Заполните форму — специалист свяжется с вами и ответит на вопросы.": { en: "Fill in the form and a specialist will contact you and answer your questions.", kk: "Форманы толтырыңыз — маман сізбен байланысып, сұрақтарыңызға жауап береді." },
    "Об услуге": { en: "About the service", kk: "Қызмет туралы" },
    "Точный перечень работ фиксируем в договоре.": { en: "The exact scope of work is set out in the contract.", kk: "Жұмыстардың нақты тізімін шартта бекітеміз." },
    "Оставьте заявку — специалист свяжется с вами и предложит оптимальный формат работы.": { en: "Send an inquiry and a specialist will contact you with the best working format.", kk: "Өтінім қалдырыңыз — маман сізбен байланысып, оңтайлы жұмыс форматын ұсынады." },
    "Бухгалтерский учёт — фундамент налоговой отчётности, расчётов с персоналом и управленческих решений. Мы ведём его так, чтобы данные всегда были актуальны, а отчётность сдавалась вовремя.": { en: "Accounting is the foundation of tax reporting, payroll and management decisions. We keep it so your data is always up to date and reports are filed on time.", kk: "Бухгалтерлік есеп — салықтық есептіліктің, персоналмен есеп айырысудың және басқару шешімдерінің іргетасы. Біз оны деректер әрдайым өзекті, ал есептілік уақытында тапсырылатындай жүргіземіз." },
    "Начинаем с диагностики: оцениваем состояние учёта, согласуем перечень работ и порядок обмена документами.": { en: "We start with a review: we assess your books and agree the list of work and the way documents are exchanged.", kk: "Диагностикадан бастаймыз: есептің жағдайын бағалап, жұмыстар тізімі мен құжат алмасу тәртібін келісеміз." },
    "Работаем с ИП, ТОО и другими формами бизнеса. Подходящий формат определяем на первой консультации.": { en: "We work with sole proprietors, LLPs and other business forms. The right format is defined at the first consultation.", kk: "ЖК, ЖШС және бизнестің басқа нысандарымен жұмыс істейміз. Қолайлы форматты алғашқы кеңесте анықтаймыз." },
    "Достаточно описать деятельность и текущее состояние учёта — список документов пришлём после обсуждения.": { en: "Just describe your business and the current state of your books — we will send the list of documents after we talk.", kk: "Қызметіңізді және есептің қазіргі жағдайын сипаттау жеткілікті — құжаттар тізімін талқылаудан кейін жібереміз." },
    "Консалтинг даёт взгляд со стороны: мы структурируем информацию, оцениваем варианты и предлагаем конкретный план действий.": { en: "Consulting gives you an outside view: we structure the information, weigh the options and propose a concrete action plan.", kk: "Консалтинг сырттан қарауға мүмкіндік береді: ақпаратты жүйелеп, нұсқаларды бағалаймыз және нақты іс-қимыл жоспарын ұсынамыз." },
    "Вы описываете задачу — мы согласуем тему, формат и ожидаемый результат консультации.": { en: "You describe the task, and we agree the topic, format and expected outcome of the consultation.", kk: "Сіз міндетті сипаттайсыз — біз кеңестің тақырыбын, форматын және күтілетін нәтижесін келісеміз." },
    "Кадровые документы требуются при приёме, переводе и увольнении сотрудников и при проверках. Мы ведём их точно и в соответствии с Трудовым кодексом РК.": { en: "HR documents are required for hiring, transfers, dismissals and inspections. We keep them accurately and in line with the Labour Code of Kazakhstan.", kk: "Кадрлық құжаттар қызметкерлерді қабылдау, ауыстыру, жұмыстан босату кезінде және тексерулерде талап етіледі. Біз оларды нақты әрі ҚР Еңбек кодексіне сәйкес жүргіземіз." },
    "Сначала проверяем текущие документы, затем согласуем, какие задачи и процессы вы передаёте нам.": { en: "First we review your current documents, then agree which tasks and processes you hand over to us.", kk: "Алдымен ағымдағы құжаттарды тексеріп, содан кейін бізге қандай міндеттер мен процестерді беретініңізді келісеміз." },
    "Финансовая отчётность показывает собственнику, банкам и партнёрам реальное положение компании: активы, обязательства, доходы и денежные потоки. Мы готовим её по данным учёта и сверяем показатели между всеми формами.": { en: "Financial statements show owners, banks and partners the company's real position: assets, liabilities, income and cash flows. We prepare them from your accounting data and reconcile the figures across all forms.", kk: "Қаржылық есептілік иесіне, банктерге және серіктестерге компанияның нақты жағдайын көрсетеді: активтер, міндеттемелер, кірістер және ақша ағындары. Біз оны есеп деректері бойынша дайындап, көрсеткіштерді барлық нысандар арасында салыстырамыз." },
    "Состав и сроки отчётности зависят от формы и размера компании — их мы определяем на первой консультации.": { en: "The set of statements and deadlines depend on the company's legal form and size — we define them at the first consultation.", kk: "Есептіліктің құрамы мен мерзімдері компанияның нысаны мен көлеміне байланысты — оларды алғашқы кеңесте анықтаймыз." },
    "Налоговые требования регулярно меняются, а ошибка в расчётах или сроках обходится дорого. Мы контролируем обязательства вашего бизнеса, чтобы налоги рассчитывались верно и вовремя.": { en: "Tax rules change regularly, and a mistake in calculations or deadlines is costly. We keep track of your business's obligations so taxes are calculated correctly and on time.", kk: "Салық талаптары жиі өзгереді, ал есептеулердегі немесе мерзімдердегі қате қымбатқа түседі. Салықтар дұрыс әрі уақытында есептелуі үшін бизнесіңіздің міндеттемелерін бақылаймыз." },
    "Начинаем с анализа вашей ситуации и документов, затем согласуем объём сопровождения.": { en: "We start by analysing your situation and documents, then agree the scope of support.", kk: "Жағдайыңыз бен құжаттарыңызды талдаудан бастап, содан кейін сүйемелдеу көлемін келісеміз." },
    "под ваши задачи.": { en: "for your needs.", kk: "жұмыс форматы." },
    "Профессионалы в учёте —": { en: "Professionals in accounting —", kk: "Есептегі кәсіпқойлар —" },
    "уверенность в результате.": { en: "confidence in the result.", kk: "нәтижеге сенімділік." },
    "GYG ACADEMY — консалтинговая компания, в которой работают профессиональные специалисты в сфере бухгалтерского учёта и налогообложения.": { en: "GYG ACADEMY is a consulting firm staffed by professional specialists in accounting and taxation.", kk: "GYG ACADEMY — бухгалтерлік есеп және салық салу саласындағы кәсіби мамандар жұмыс істейтін консалтингтік компания." },
    "Сопровождаем компании и индивидуальных предпринимателей по всему Казахстану: ведём учёт, законно оптимизируем налоговую нагрузку, проверяем обоснованность расходов и внедряем кадровый учёт «под ключ».": { en: "We support companies and sole proprietors across Kazakhstan: we keep the books, legally optimise the tax burden, check that expenses are justified and set up HR record-keeping from the ground up.", kk: "Қазақстан бойынша компаниялар мен жеке кәсіпкерлерді сүйемелдейміз: есеп жүргіземіз, салық жүктемесін заңды түрде оңтайландырамыз, шығыстардың негізділігін тексереміз және кадрлық есепті толық енгіземіз." },
    "Каждого клиента ведёт опытный специалист. Работа начинается с диагностики: изучаем состояние учёта, находим риски и резервы экономии, закрепляем задачи и ответственность в договоре.": { en: "Every client is handled by an experienced specialist. Work starts with a review: we assess your books, identify risks and possible savings, and set tasks and responsibilities in the contract.", kk: "Әр клиентпен тәжірибелі маман жұмыс істейді. Жұмыс диагностикадан басталады: есептің жағдайын зерделеп, тәуекелдер мен үнемдеу мүмкіндіктерін табамыз, міндеттер мен жауапкершілікті шартта бекітеміз." },
    "Бухгалтерский и налоговый учёт, кадровое делопроизводство, финансовая отчётность, бизнес-консалтинг, открытие и закрытие компаний, лицензия МФО и регистрация компаний для иностранных инвесторов.": { en: "Accounting and tax, HR administration, financial reporting, business consulting, company registration and closure, MFO licensing and company set-up for foreign investors.", kk: "Бухгалтерлік және салықтық есеп, кадрлық іс жүргізу, қаржылық есептілік, бизнес-консалтинг, компанияларды ашу және жабу, МҚҰ лицензиясы және шетелдік инвесторларға компания тіркеу." },
    "Подписание документов для лицензирования": { en: "Signing documents for licensing", kk: "Лицензиялауға арналған құжаттарға қол қою" },
    "Лицензия МФО": { en: "MFO licence", kk: "МҚҰ лицензиясы" },
    "Сопровождаем получение лицензии на микрофинансовую деятельность — от подготовки документов до выдачи лицензии.": { en: "We guide you through obtaining a microfinance licence — from preparing documents to receiving the licence.", kk: "Микроқаржылық қызметке лицензия алуды сүйемелдейміз — құжаттарды дайындаудан лицензия берілгенге дейін." },
    "Офис новой компании": { en: "Office of a new company", kk: "Жаңа компанияның кеңсесі" },
    "Открытие и закрытие компаний": { en: "Company registration and closure", kk: "Компанияларды ашу және жабу" },
    "Регистрируем ТОО и ИП, вносим изменения и проводим ликвидацию компаний — быстро и без лишних визитов.": { en: "We register LLPs and sole proprietorships, make changes and wind up companies — quickly and without unnecessary visits.", kk: "ЖШС мен ЖК-ны тіркейміз, өзгерістер енгіземіз және компанияларды таратамыз — жылдам әрі артық барусыз." },
    "Деловая встреча с иностранным партнёром": { en: "Business meeting with a foreign partner", kk: "Шетелдік серіктеспен іскерлік кездесу" },
    "Компания для иностранного инвестора": { en: "Company for a foreign investor", kk: "Шетелдік инвесторға арналған компания" },
    "Готовим компанию для иностранного инвестора под ключ — от регистрации и счёта в банке до учёта и налогов.": { en: "We set up a turnkey company for foreign investors — from registration and a bank account to accounting and tax.", kk: "Шетелдік инвесторға компанияны толық дайындаймыз — тіркеу мен банк шотынан бастап есеп пен салыққа дейін." },
    "Да. Документы принимаем онлайн, а при необходимости встречаемся в наших офисах: г. Шымкент и г. Сарыагаш.": { en: "Yes. We accept documents online and, if needed, meet at our offices in Shymkent and Saryagash.", kk: "Иә. Құжаттарды онлайн қабылдаймыз, қажет болса кеңселерімізде кездесеміз: Шымкент қ. және Сарыағаш қ." },
    "Площадь Ордабасы в Шымкенте": { en: "Ordabasy Square in Shymkent", kk: "Шымкенттегі Ордабасы алаңы" },
    "Здравствуйте! Хочу получить консультацию по услуге:": { en: "Hello! I would like a consultation on:", kk: "Сәлеметсіз бе! Мына қызмет бойынша кеңес алғым келеді:" },
    "Здравствуйте! Хочу обсудить формат работы:": { en: "Hello! I would like to discuss the working format:", kk: "Сәлеметсіз бе! Жұмыс форматын талқылағым келеді:" },
    "Быстро отвечаем в WhatsApp и по телефону, документы принимаем онлайн.": { en: "We reply quickly on WhatsApp and by phone, and accept documents online.", kk: "WhatsApp және телефон арқылы жедел жауап береміз, құжаттарды онлайн қабылдаймыз." },
    "Пишете нам в WhatsApp или звоните по телефону.": { en: "You message us on WhatsApp or give us a call.", kk: "Бізге WhatsApp-қа жазасыз немесе телефон арқылы хабарласасыз." },
    "Ведём учёт и отчётность, регулярно сообщаем о результатах.": { en: "We keep your books and reports and update you regularly on results.", kk: "Есеп пен есептілікті жүргізіп, нәтижелер туралы тұрақты хабардар етеміз." },
    "под единым контролем": { en: "under one point of control", kk: "бір бақылауда" },
    "Напишите нам в WhatsApp — уточним детали и предложим оптимальное решение.": { en: "Message us on WhatsApp — we will clarify the details and propose the best solution.", kk: "Бізге WhatsApp-қа жазыңыз — мәліметтерді нақтылап, оңтайлы шешім ұсынамыз." },
    "КАЗАХСТАН": { en: "KAZAKHSTAN", kk: "ҚАЗАҚСТАН" },
    "г. Шымкент, ул. Жолдасбекова, 51": { en: "51 Zholdasbekov St., Shymkent", kk: "Шымкент қ., Жолдасбеков к-сі, 51" },
    "г. Сарыагаш, ул. Толе би, 25": { en: "25 Tole Bi St., Saryagash", kk: "Сарыағаш қ., Төле би к-сі, 25" },
    "направлений услуг": { en: "service areas", kk: "қызмет бағыты" },
    "офиса: Шымкент и Сарыагаш": { en: "offices: Shymkent and Saryagash", kk: "кеңсе: Шымкент және Сарыағаш" },
    "работаем по всему Казахстану": { en: "we work across Kazakhstan", kk: "бүкіл Қазақстан бойынша жұмыс істейміз" },
    "Написать в WhatsApp": { en: "Message us on WhatsApp", kk: "WhatsApp-қа жазу" },
    "Телефон": { en: "Phone", kk: "Телефон" },
    "г. Шымкент": { en: "Shymkent", kk: "Шымкент қ." },
    "г. Сарыагаш": { en: "Saryagash", kk: "Сарыағаш қ." },
    "уверенность в результате": { en: "confidence in the result", kk: "нәтижеге сенімділік" },
    "под ваши задачи": { en: "for your needs", kk: "жұмыс форматы" },
    "к порядку в финансах": { en: "to order in your finances", kk: "бес қадам" },
    "вопросы": { en: "questions", kk: "сұрақтар" },
    "г. Шымкент и г. Сарыагаш —": { en: "Shymkent and Saryagash —", kk: "Шымкент қ. және Сарыағаш қ. —" },
    "под ваши задачи": { en: "for your needs", kk: "жұмыс форматы" },

    "Язык · Тіл · Language": { en: "Язык · Тіл · Language", kk: "Язык · Тіл · Language" },
    "Русский (RU)": { en: "Русский (RU)", kk: "Русский (RU)" },
    "Қазақша (KZ)": { en: "Қазақша (KZ)", kk: "Қазақша (KZ)" },
    "Қазақша": { en: "Қазақша", kk: "Қазақша" },
    "English (EN)": { en: "English (EN)", kk: "English (EN)" },
    "English": { en: "English", kk: "English" },
    "Шесть вещей, которые вы получаете, когда учёт ведём мы.": { en: "Six things you get when we keep your books.", kk: "Есебіңізді біз жүргізгенде алатын алты нәрсе." },
    "Офис рядом или онлайн": { en: "Office nearby or online", kk: "Жақын кеңсе немесе онлайн" },
    "Встречаемся в офисе в г. Шымкент или г. Сарыагаш, а с клиентами из других городов работаем онлайн.": { en: "Meet us at the office in Shymkent or Saryagash; clients from other cities work with us online.", kk: "Шымкент қ. немесе Сарыағаш қ. кеңсесінде кездесеміз, басқа қалалардағы клиенттермен онлайн жұмыс істейміз." },
    "Один подрядчик вместо нескольких": { en: "One contractor instead of several", kk: "Бірнеше орындаушының орнына біреу" },
    "Бухгалтерию, налоги, кадры, отчётность и консалтинг ведёт одна команда — она же отвечает за результат.": { en: "Accounting, tax, HR, reporting and consulting are handled by one team, and that team answers for the result.", kk: "Бухгалтерияны, салықты, кадрларды, есептілік пен консалтингті бір команда жүргізеді — нәтижеге де сол жауап береді." },
    "Учёт по закону": { en: "Accounting by the law", kk: "Заңға сай есеп" },
    "Отчёты и платежи вовремя": { en: "Reports and payments on time", kk: "Есептер мен төлемдер уақтылы" },
    "Следим за сроками сдачи отчётности и уплаты налогов, чтобы вы не получили штраф за просрочку.": { en: "We track reporting and tax payment deadlines so you are not fined for being late.", kk: "Есептілік тапсыру және салық төлеу мерзімдерін қадағалаймыз, сондықтан кешіктіргені үшін айыппұл алмайсыз." },
    "Стоимость известна заранее": { en: "The price is known in advance", kk: "Құны алдын ала белгілі" },
    "Быстро отвечаем": { en: "Quick replies", kk: "Жылдам жауап береміз" },
    "Что вы получаете,": { en: "What you get", kk: "Бізбен жұмыс істегенде" },
    "работая с нами": { en: "working with us", kk: "не аласыз" },
    "Бухгалтерия, налоги и кадры для ТОО и ИП": { en: "Accounting, tax and HR for LLPs and sole proprietors", kk: "ЖШС мен ЖК-ға арналған бухгалтерия, салық және кадрлар" },
    "Три формата работы": { en: "Three ways to work with us", kk: "Жұмыстың үш форматы" },
    "Как мы начинаем работу": { en: "How we start working together", kk: "Жұмысты қалай бастаймыз" },
    "Напишите нам": { en: "Get in touch", kk: "Бізге жазыңыз" },
    "Каждый этап согласуем с вами заранее.": { en: "We agree every step with you in advance.", kk: "Әр кезеңді сізбен алдын ала келісеміз." },
    "2ГИС": { en: "2GIS", kk: "2ГИС" },
    "Опишите задачу в сообщении — мы ответим и уточним детали.": { en: "Describe your task in a message — we will reply and clarify the details.", kk: "Міндетіңізді хабарламада сипаттаңыз — жауап беріп, мәліметтерді нақтылаймыз." },
    "Позвоните, если удобнее обсудить задачу голосом.": { en: "Call us if you prefer to discuss your task by voice.", kk: "Міндетті дауыспен талқылау ыңғайлы болса, қоңырау шалыңыз." },
    "Для документов и официальных писем.": { en: "For documents and official letters.", kk: "Құжаттар мен ресми хаттар үшін." },
    "именно нас": { en: "us", kk: "дәл бізді таңдайды" },
    "Шесть причин доверить учёт GYG Academy.": { en: "Six reasons to trust GYG Academy with your books.", kk: "Есепті GYG Academy-ге сеніп тапсырудың алты себебі." },
    "Бухгалтера приходится искать в своём городе": { en: "You have to find an accountant in your own city", kk: "Бухгалтерді өз қалаңыздан іздеуге тура келеді" },
    "Бухгалтер, налоговик и кадровик — разные люди": { en: "Accountant, tax adviser and HR officer are different people", kk: "Бухгалтер, салық маманы және кадр маманы — әртүрлі адамдар" },
    "Изменения в законах легко пропустить": { en: "Changes in the law are easy to miss", kk: "Заңдағы өзгерістерді байқамай қалу оңай" },
    "Есть риск штрафа за просроченный отчёт": { en: "There is a risk of a fine for a late report", kk: "Кешіккен есеп үшін айыппұл алу қаупі бар" },
    "Итоговая стоимость становится ясна в конце": { en: "The final cost becomes clear only at the end", kk: "Түпкі құны соңында ғана белгілі болады" },
    "Ответа приходится ждать": { en: "You have to wait for an answer", kk: "Жауапты күтуге тура келеді" },
    "Обычно": { en: "Usually", kk: "Әдетте" },
    "С GYG Academy": { en: "With GYG Academy", kk: "GYG Academy-мен" },
    "офиса": { en: "offices", kk: "кеңсе" },
    "услуг": { en: "services", kk: "қызмет" },
    "языка": { en: "languages", kk: "тіл" },
    "договор": { en: "contract", kk: "шарт" },
    "г. Шымкент и г. Сарыагаш": { en: "Shymkent and Saryagash", kk: "Шымкент қ. және Сарыағаш қ." },
    "от учёта до лицензии МФО": { en: "from bookkeeping to an MFO licence", kk: "есептен МҚҰ лицензиясына дейін" },
    "русский и казахский": { en: "Russian and Kazakh", kk: "орыс және қазақ" },
    "на все услуги": { en: "for all services", kk: "барлық қызметке" },
    "Подходит, если есть вопрос или нужно понять, в каком состоянии учёт.": { en: "Right for you if you have a question or need to understand the state of your books.", kk: "Сұрағыңыз болса немесе есептің жағдайын түсіну керек болса, сәйкес келеді." },
    "Подходит, если нужна постоянная бухгалтерия без своего штата.": { en: "Right for you if you need ongoing bookkeeping without your own staff.", kk: "Өз штатыңызсыз тұрақты бухгалтерия керек болса, сәйкес келеді." },
    "Подходит, если нужны только отдельные услуги.": { en: "Right for you if you need only some services.", kk: "Тек жекелеген қызметтер керек болса, сәйкес келеді." },
    "Разбор вашей ситуации": { en: "A review of your situation", kk: "Жағдайыңызды талдау" },
    "Ответы на вопросы по учёту и налогам": { en: "Answers on accounting and tax", kk: "Есеп пен салық бойынша сұрақтарға жауап" },
    "План следующих шагов": { en: "A plan of next steps", kk: "Келесі қадамдар жоспары" },
    "Сдача отчётности в срок": { en: "Reports filed on time", kk: "Есептілікті уақытында тапсыру" },
    "Один договор на всё": { en: "One contract for everything", kk: "Барлығына бір шарт" },
    "Только нужные вам услуги": { en: "Only the services you need", kk: "Тек сізге керек қызметтер" },
    "Состав работ согласуем вместе": { en: "We agree the scope together", kk: "Жұмыс құрамын бірге келісеміз" },
    "Стоимость фиксируем в договоре": { en: "The price is fixed in the contract", kk: "Құнын шартта бекітеміз" },
    "Обсудить формат": { en: "Discuss this format", kk: "Форматты талқылау" },
    "Что входит": { en: "What is included", kk: "Құрамына кіреді" },
    "Всё в одном договоре": { en: "All in one contract", kk: "Барлығы бір шартта" },
    "Маршрут в 2ГИС": { en: "Route in 2GIS", kk: "2ГИС-те бағыт" },
    "Выберите тему — откроется WhatsApp с готовым сообщением.": { en: "Pick a topic and WhatsApp opens with a ready message.", kk: "Тақырыпты таңдаңыз — WhatsApp дайын хабарламамен ашылады." },
    "Другой вопрос": { en: "Another question", kk: "Басқа сұрақ" },
    "Или свяжитесь напрямую": { en: "Or contact us directly", kk: "Немесе тікелей хабарласыңыз" },
    "Бухгалтерия и налоги для ТОО и ИП в Шымкенте — GYG Academy": { en: "Accounting and tax for LLPs and sole proprietors in Shymkent — GYG Academy", kk: "Шымкенттегі ЖШС мен ЖК-ға бухгалтерия және салық — GYG Academy" },
    "Отправляем заявку…": { en: "Sending your inquiry…", kk: "Өтінім жіберілуде…" },
    "Спасибо! Заявка отправлена. Мы свяжемся с вами.": { en: "Thank you! Your inquiry has been sent. We will be in touch.", kk: "Рақмет! Өтінім жіберілді. Сізбен хабарласамыз." },
    "Форма пока не подключена. Добавьте endpoint Formspree в form-config.js.": { en: "The form is not connected yet. Add the Formspree endpoint in form-config.js.", kk: "Форма әлі қосылмаған. form-config.js файлына Formspree endpoint мекенжайын қосыңыз." },
    "Укажите корректный номер телефона.": { en: "Please enter a valid phone number.", kk: "Телефон нөмірін дұрыс енгізіңіз." },
    "Сервис не принял заявку. Проверьте форму и попробуйте ещё раз.": { en: "The service could not accept your inquiry. Check the form and try again.", kk: "Қызмет өтінімді қабылдамады. Форманы тексеріп, қайта көріңіз." },
    "Не удалось отправить заявку. Проверьте подключение к интернету и повторите попытку.": { en: "We could not send your inquiry. Check your internet connection and try again.", kk: "Өтінімді жіберу мүмкін болмады. Интернет байланысын тексеріп, қайта көріңіз." }
  };

  // Service pages add their own strings through window.OC_EXTRA_TRANSLATIONS.
  Object.assign(translations, window.OC_EXTRA_TRANSLATIONS || {});
  const sourceTitle = document.title;

  const sourceTextNodes = [];
  const sourceAttributes = [];
  const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (textWalker.nextNode()) {
    const node = textWalker.currentNode;
    if (node.nodeValue.trim()) sourceTextNodes.push({ node, source: node.nodeValue });
  }

  const translatableAttributes = ['aria-label', 'placeholder', 'alt', 'content', 'value', 'title'];
  document.querySelectorAll('*').forEach((element) => {
    translatableAttributes.forEach((attribute) => {
      if (element.hasAttribute(attribute)) sourceAttributes.push({ element, attribute, source: element.getAttribute(attribute) });
    });
  });

  // Languages in switcher order: code, label shown in the corner, native name.
  const LANGUAGES = [['ru', 'RU', 'Русский'], ['kk', 'KZ', 'Қазақша'], ['en', 'EN', 'English']];
  const CODES = LANGUAGES.map(([code]) => code);
  const HTML_LANG = { ru: 'ru', kk: 'kk', en: 'en' };

  // Segmented switcher (RU | KZ | EN), built after the page texts were collected so the names stay native.
  const switcher = document.querySelector('[data-lang-switcher]');
  if (switcher) {
    switcher.classList.add('lang-seg');
    switcher.setAttribute('role', 'group');
    switcher.setAttribute('aria-label', 'Язык · Тіл · Language');
    switcher.innerHTML = LANGUAGES.map(([code, label, name]) =>
      `<button type="button" data-language="${code}" lang="${HTML_LANG[code]}" aria-pressed="false" aria-label="${name} (${label})" title="${name}">${label}</button>`).join('');
  }

  let currentLanguage = 'ru';
  const buttons = [...document.querySelectorAll('[data-language]')];

  function translated(source, language = currentLanguage, contextNode = null) {
    const entry = translations[source.trim()];
    if (language === 'kk' && source.trim() === 'для вашего бизнеса.' && contextNode?.parentElement?.closest('#offers-title')) return 'шешім.';
    return language === 'ru' || !entry ? source : entry[language] || source;
  }

  function replaceText(source, language, node) {
    const match = source.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!match) return source;
    return `${match[1]}${translated(match[2], language, node)}${match[3]}`;
  }

  function applyLanguage(language) {
    if (!CODES.includes(language)) language = 'ru';
    currentLanguage = language;
    document.documentElement.lang = HTML_LANG[language];
    document.title = translated(sourceTitle, language);
    sourceTextNodes.forEach((binding) => { binding.node.nodeValue = replaceText(sourceFor(binding, language), language, binding.node); });
    sourceAttributes.forEach(({ element, attribute, source }) => {
      element.setAttribute(attribute, translated(source, language));
    });
    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
      if (button.getAttribute('role') === 'menuitemradio') button.setAttribute('aria-checked', String(button.dataset.language === language));
    });
    const code = switcher?.querySelector('.lang-code');
    if (code) code.textContent = LANGUAGES.find(([c]) => c === language)[1];
    document.dispatchEvent(new CustomEvent('site-language-change', { detail: { language } }));
  }

  // A language the visitor picks by hand is remembered and always wins over the country guess.
  const CHOICE_KEY = 'gyg-language-choice';
  buttons.forEach((button) => button.addEventListener('click', () => {
    try { localStorage.setItem(CHOICE_KEY, button.dataset.language); } catch (_) { /* Storage may be unavailable. */ }
    applyLanguage(button.dataset.language);
  }));
  document.querySelectorAll('#contact-form .form-status').forEach((status) => {
    document.addEventListener('site-language-change', () => {
      if (status.dataset.sourceMessage) status.textContent = translated(status.dataset.sourceMessage);
    });
  });

  // Replaces a node's Russian source text (e.g. from the admin panel). If the new
  // text has no translation, other languages keep showing the previous translated text.
  function refreshNode(node, source = node.nodeValue) {
    const binding = sourceTextNodes.find((item) => item.node === node);
    if (!binding) {
      node.nodeValue = source;
      return;
    }
    if (!binding.fallback) binding.fallback = binding.source;
    binding.source = source;
  }

  function sourceFor({ source, fallback }, language) {
    if (language === 'ru' || !fallback || translations[source.trim()]) return source;
    return fallback;
  }

  window.siteI18n = {
    apply: applyLanguage,
    current: () => currentLanguage,
    t: (source) => translated(source),
    refreshNode
  };

  // A shared link can pick the language: ?lang=en, kk (kz), ru.
  const URL_CODES = { ru: 'ru', en: 'en', kk: 'kk', kz: 'kk' };
  const urlLanguage = URL_CODES[new URLSearchParams(location.search).get('lang')?.toLowerCase()];
  let savedLanguage = null;
  try { savedLanguage = localStorage.getItem(CHOICE_KEY); } catch (_) { /* Storage may be unavailable. */ }
  applyLanguage(urlLanguage || savedLanguage || 'ru');

  // First visit without a choice: pick the language by the visitor's country.
  // Kazakhstan, Russia, Central Asia and other Russian-speaking countries get Russian; everyone else gets English.
  const BY_COUNTRY = { KZ: 'ru', RU: 'ru', BY: 'ru', UA: 'ru', AM: 'ru', AZ: 'ru', GE: 'ru', MD: 'ru', TM: 'ru',
                       UZ: 'ru', KG: 'ru', TJ: 'ru' };
  function languageForCountry(country) { return BY_COUNTRY[country] || 'en'; }
  if (!urlLanguage && !savedLanguage) {
    let cached = null;
    try { cached = sessionStorage.getItem('gyg-country'); } catch (_) { /* Storage may be unavailable. */ }
    const useCountry = (country) => {
      if (!country) return;
      try { localStorage.getItem(CHOICE_KEY) || applyLanguage(languageForCountry(country)); } catch (_) { applyLanguage(languageForCountry(country)); }
    };
    if (cached) {
      useCountry(cached);
    } else if (window.fetch) {
      const controller = window.AbortController ? new AbortController() : null;
      const timer = setTimeout(() => controller?.abort(), 3500);
      fetch('https://get.geojs.io/v1/ip/country.json', { signal: controller?.signal, credentials: 'omit', referrerPolicy: 'no-referrer' })
        .then((response) => (response.ok ? response.json() : null))
        .then((data) => {
          const country = String(data?.country || '').toUpperCase();
          if (!/^[A-Z]{2}$/.test(country)) return;
          try { sessionStorage.setItem('gyg-country', country); } catch (_) { /* Storage may be unavailable. */ }
          useCountry(country);
        })
        .catch(() => { /* No network or blocked: stay on Russian. */ })
        .finally(() => clearTimeout(timer));
    }
  }

  // Keep ?lang= in the address in step with the switcher, so a copied link opens in the same language.
  document.addEventListener('site-language-change', ({ detail }) => {
    const url = new URL(location.href);
    if (detail.language === 'ru') url.searchParams.delete('lang'); else url.searchParams.set('lang', detail.language);
    history.replaceState(history.state, '', url);
  });
})();
