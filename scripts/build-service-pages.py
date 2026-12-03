#!/usr/bin/env python3
"""Build the service detail pages (services/<slug>.html) and their translations (i18n-services.js).

All page text lives below as (ru, en, kk) triples, so the four pages share one layout and
every string has its English and Kazakh version. Run after changing the text or after
scripts/bump-version.py (the pages reuse the cache versions from index.html):

    python scripts/build-service-pages.py
"""
import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "services"

T = lambda ru, en, kk: (ru, en, kk)  # noqa: E731 — a translated string

# ---------- shared labels ----------
L = {
    "home": T("Главная", "Home", "Басты бет"),
    "crumbs": T("Навигационная цепочка", "Breadcrumb", "Навигация тізбегі"),
    "services": T("Услуги", "Services", "Қызметтер"),
    "all": T("Все услуги", "All services", "Барлық қызметтер"),
    "eyebrow": T("УСЛУГА", "SERVICE", "ҚЫЗМЕТ"),
    "request": T("Написать в WhatsApp", "Message us on WhatsApp", "WhatsApp-қа жазу"),
    "about": T("Об услуге", "About the service", "Қызмет туралы"),
    "tasks": T("Какие задачи решает", "What it solves", "Қандай міндеттерді шешеді"),
    "benefits": T("Что вы получаете", "What you get", "Сіз не аласыз"),
    "process": T("Как проходит сотрудничество", "How we work together", "Ынтымақтастық қалай өтеді"),
    "included": T("Что может входить в услугу", "What the service can include", "Қызметке не кіруі мүмкін"),
    "scope": T("Точный перечень работ фиксируем в договоре.", "The exact scope of work is set out in the contract.", "Жұмыстардың нақты тізімін шартта бекітеміз."),
    "faq": T("Частые вопросы", "Frequently asked questions", "Жиі қойылатын сұрақтар"),
    "cta_title": T("Обсудим вашу задачу", "Let's discuss your task", "Міндетіңізді талқылайық"),
    "cta_text": T("Оставьте заявку — специалист свяжется с вами и предложит оптимальный формат работы.", "Send an inquiry and a specialist will contact you with the best working format.", "Өтінім қалдырыңыз — маман сізбен байланысып, оңтайлы жұмыс форматын ұсынады."),
    "others": T("Другие услуги", "Other services", "Басқа қызметтер"),
    "more": T("Подробнее", "Learn more", "Толығырақ"),
    "contacts": T("Контакты", "Contact", "Байланыс"),
    "office": T("Наш офис", "Our office", "Біздің кеңсе"),
    "address": T("г. Шымкент, ул. Жолдасбекова, 51", "51 Zholdasbekov St., Shymkent", "Шымкент қ., Жолдасбеков к-сі, 51"),
    "address2": T("г. Сарыагаш, ул. Толе би, 25", "25 Tole Bi St., Saryagash", "Сарыағаш қ., Төле би к-сі, 25"),
    "open2gis": T("Открыть в 2ГИС", "Open in 2GIS", "2ГИС-те ашу"),
    "cost_q": T("Как определяется стоимость?", "How is the price determined?", "Құны қалай анықталады?"),
    "cost_a": T("Стоимость зависит от объёма операций, количества сотрудников и налогового режима. Точную цену называем после короткой консультации.", "The price depends on the volume of transactions, the number of employees and the tax regime. We give an exact price after a short consultation.", "Құны операциялар көлеміне, қызметкерлер санына және салық режиміне байланысты. Нақты бағаны қысқа кеңестен кейін айтамыз."),
}

# The collaboration steps reuse the home page's wording (already translated in i18n.js).
STEPS = [("Заявка", "Пишете нам в WhatsApp или звоните по телефону."),
         ("Консультация", "Изучаем вашу деятельность, состояние учёта и задачи."),
         ("Предложение", "Предлагаем формат работы, состав услуг и стоимость."),
         ("Договор", "Подписываем договор и закрепляем сроки и ответственность.")]

PHOTO = "https://images.unsplash.com/photo-{}?auto=format&fit=crop&q=80&w={}&h={}"

SERVICES = [
    {
        "slug": "accounting",
        "photo": "1772588627373-729b0f47e5bb",
        "alt": T("Специалист проверяет документы и расчёты на калькуляторе", "A specialist checks documents and calculations", "Маман құжаттар мен есептеулерді тексеруде"),
        "name": T("Бухгалтерский учёт", "Accounting", "Бухгалтерлік есеп"),
        "lead": T("Ведём учёт по первичным документам, закрываем периоды и сдаём отчётность без опозданий.", "We keep the books from source documents, close periods and file reports on time.", "Бастапқы құжаттар бойынша есеп жүргізіп, кезеңдерді жабамыз және есептілікті кешіктірмей тапсырамыз."),
        "about": [
            T("Бухгалтерский учёт — фундамент налоговой отчётности, расчётов с персоналом и управленческих решений. Мы ведём его так, чтобы данные всегда были актуальны, а отчётность сдавалась вовремя.", "Accounting is the foundation of tax reporting, payroll and management decisions. We keep it so your data is always up to date and reports are filed on time.", "Бухгалтерлік есеп — салықтық есептіліктің, персоналмен есеп айырысудың және басқару шешімдерінің іргетасы. Біз оны деректер әрдайым өзекті, ал есептілік уақытында тапсырылатындай жүргіземіз."),
            T("Начинаем с диагностики: оцениваем состояние учёта, согласуем перечень работ и порядок обмена документами.", "We start with a review: we assess your books and agree the list of work and the way documents are exchanged.", "Диагностикадан бастаймыз: есептің жағдайын бағалап, жұмыстар тізімі мен құжат алмасу тәртібін келісеміз."),
        ],
        "tasks": [
            T("Документы и первичная документация разрознены и плохо систематизированы.", "Documents and source records are scattered and poorly organised.", "Құжаттар мен бастапқы құжаттама шашыраңқы және жүйеленбеген."),
            T("Нет уверенности, что отчётность сдаётся полностью и в срок.", "You are not sure that reports are filed completely and on time.", "Есептіліктің толық және уақытында тапсырылатынына сенім жоқ."),
            T("Собственнику не хватает времени разбираться в учёте самостоятельно.", "The owner has no time to deal with the accounting personally.", "Иесінің есепті өзі түсінуге уақыты жетпейді."),
            T("Нужен понятный порядок обмена документами с бухгалтером.", "You need a clear way to exchange documents with your accountant.", "Бухгалтермен құжат алмасудың түсінікті тәртібі қажет."),
        ],
        "benefits": [
            T("Порядок в учётных данных и документах.", "Accounting records and documents in order.", "Есеп деректері мен құжаттарда тәртіп."),
            T("Понятный график работ и сроков.", "A clear schedule of work and deadlines.", "Жұмыстар мен мерзімдердің түсінікті кестесі."),
            T("Прозрачная картина финансов компании.", "A transparent picture of the company's finances.", "Компания қаржысының айқын көрінісі."),
            T("Больше времени на развитие бизнеса.", "More time to grow your business.", "Бизнесті дамытуға көбірек уақыт."),
        ],
        "included": [
            T("Ведение бухгалтерского учёта по данным первичных документов.", "Bookkeeping based on source documents.", "Бастапқы құжаттар деректері бойынша бухгалтерлік есеп жүргізу."),
            T("Подготовка и сдача налоговой и статистической отчётности.", "Preparing and filing tax and statistical reports.", "Салықтық және статистикалық есептілікті дайындау және тапсыру."),
            T("Расчёт заработной платы и связанных с ней налогов и взносов.", "Payroll and the related taxes and contributions.", "Жалақыны және оған байланысты салықтар мен жарналарды есептеу."),
            T("Сверки с контрагентами и контроль первичной документации.", "Reconciliations with counterparties and checks of source documents.", "Контрагенттермен салыстыру және бастапқы құжаттаманы бақылау."),
            T("Консультации по текущим учётным вопросам.", "Advice on day-to-day accounting questions.", "Ағымдағы есеп мәселелері бойынша кеңестер."),
        ],
        "faq": [
            (T("С какими компаниями вы работаете?", "What kind of companies do you work with?", "Қандай компаниялармен жұмыс істейсіз?"),
             T("Работаем с ИП, ТОО и другими формами бизнеса. Подходящий формат определяем на первой консультации.", "We work with sole proprietors, LLPs and other business forms. The right format is defined at the first consultation.", "ЖК, ЖШС және бизнестің басқа нысандарымен жұмыс істейміз. Қолайлы форматты алғашқы кеңесте анықтаймыз.")),
            (T("Что нужно для начала работы?", "What do you need to get started?", "Жұмысты бастау үшін не қажет?"),
             T("Достаточно описать деятельность и текущее состояние учёта — список документов пришлём после обсуждения.", "Just describe your business and the current state of your books — we will send the list of documents after we talk.", "Қызметіңізді және есептің қазіргі жағдайын сипаттау жеткілікті — құжаттар тізімін талқылаудан кейін жібереміз.")),
        ],
    },
    {
        "slug": "tax",
        "photo": "1709880945165-d2208c6ad2ec",
        "alt": T("Калькулятор и ноутбук на рабочем столе бухгалтера", "A calculator and laptop on an accountant's desk", "Бухгалтер үстеліндегі калькулятор мен ноутбук"),
        "name": T("Налоговое сопровождение", "Tax support", "Салықтық сүйемелдеу"),
        "lead": T("Рассчитываем налоги, готовим декларации и сопровождаем компанию во взаимодействии с налоговыми органами.", "We calculate taxes, prepare returns and support your company in dealings with the tax authorities.", "Салықтарды есептеп, декларациялар дайындаймыз және компанияны салық органдарымен қарым-қатынаста сүйемелдейміз."),
        "about": [
            T("Налоговые требования регулярно меняются, а ошибка в расчётах или сроках обходится дорого. Мы контролируем обязательства вашего бизнеса, чтобы налоги рассчитывались верно и вовремя.", "Tax rules change regularly, and a mistake in calculations or deadlines is costly. We keep track of your business's obligations so taxes are calculated correctly and on time.", "Салық талаптары жиі өзгереді, ал есептеулердегі немесе мерзімдердегі қате қымбатқа түседі. Салықтар дұрыс әрі уақытында есептелуі үшін бизнесіңіздің міндеттемелерін бақылаймыз."),
            T("Начинаем с анализа вашей ситуации и документов, затем согласуем объём сопровождения.", "We start by analysing your situation and documents, then agree the scope of support.", "Жағдайыңыз бен құжаттарыңызды талдаудан бастап, содан кейін сүйемелдеу көлемін келісеміз."),
        ],
        "tasks": [
            T("Непонятно, какие налоги и в какие сроки нужно платить.", "It is unclear which taxes are due and when.", "Қандай салықтарды және қандай мерзімде төлеу керектігі түсініксіз."),
            T("Нужно подготовиться к сдаче налоговой отчётности.", "You need to prepare for filing tax returns.", "Салықтық есептілікті тапсыруға дайындалу керек."),
            T("Возник вопрос по налоговому уведомлению или запросу.", "You have received a tax notice or request.", "Салықтық хабарлама немесе сұрау бойынша мәселе туындады."),
            T("Хочется разобраться, подходит ли текущий налоговый режим.", "You want to know whether your current tax regime is the right one.", "Ағымдағы салық режимінің сәйкестігін анықтағыңыз келеді."),
        ],
        "benefits": [
            T("Ясность в налоговых обязательствах компании.", "Clarity about the company's tax obligations.", "Компанияның салықтық міндеттемелерінде айқындық."),
            T("Понятный календарь платежей и отчётности.", "A clear calendar of payments and filings.", "Төлемдер мен есептіліктің түсінікті күнтізбесі."),
            T("Понятная последовательность действий в сложных вопросах.", "A clear sequence of steps for complex questions.", "Күрделі мәселелердегі әрекеттердің түсінікті реттілігі."),
            T("Подготовленность к общению с налоговыми органами.", "Being prepared when dealing with the tax authorities.", "Салық органдарымен қарым-қатынасқа дайындық."),
        ],
        "included": [
            T("Консультации по налоговым вопросам бизнеса.", "Advice on business tax questions.", "Бизнестің салық мәселелері бойынша кеңестер."),
            T("Анализ налоговых обязательств и сроков.", "Review of tax obligations and deadlines.", "Салықтық міндеттемелер мен мерзімдерді талдау."),
            T("Подготовка налоговой отчётности.", "Preparing tax returns.", "Салықтық есептілікті дайындау."),
            T("Помощь с ответами на уведомления и запросы.", "Help with responses to notices and requests.", "Хабарламалар мен сұрауларға жауап беруге көмек."),
            T("Рекомендации по выбору налогового режима.", "Recommendations on choosing a tax regime.", "Салық режимін таңдау бойынша ұсынымдар."),
        ],
        "faq": [
            (T("Можно обратиться с одним налоговым вопросом?", "Can I come with a single tax question?", "Бір салық сұрағымен жүгінуге бола ма?"),
             T("Да. Опишите вопрос — мы уточним детали и предложим формат консультации.", "Yes. Describe your question and we will clarify the details and suggest a consultation format.",
               "Иә. Сұрағыңызды сипаттаңыз — біз мәліметтерді нақтылап, кеңес форматын ұсынамыз.")),
            (T("Вы работаете с ИП и компаниями?", "Do you work with sole proprietors and companies?", "Жеке кәсіпкерлермен және компаниялармен жұмыс істейсіз бе?"),
             T("Да, обсуждаем налоговые вопросы как индивидуальных предпринимателей, так и компаний.", "Yes, we discuss tax questions of both sole proprietors and companies.",
               "Иә, жеке кәсіпкерлердің де, компаниялардың да салық мәселелерін талқылаймыз.")),
        ],
    },
    {
        "slug": "hr",
        "photo": "1758520144427-ddb02ac74e9d",
        "alt": T("Рукопожатие на встрече с сотрудником", "A handshake at a meeting with an employee", "Қызметкермен кездесудегі қол алысу"),
        "name": T("Кадровое делопроизводство", "HR administration", "Кадрлық іс жүргізу"),
        "lead": T("Оформляем приём, перевод и увольнение сотрудников и ведём кадровые документы по Трудовому кодексу РК.", "We handle hiring, transfers and dismissals and keep HR records in line with the Labour Code of Kazakhstan.", "Қызметкерлерді қабылдауды, ауыстыруды және жұмыстан босатуды рәсімдеп, кадрлық құжаттарды ҚР Еңбек кодексіне сәйкес жүргіземіз."),
        "about": [
            T("Кадровые документы требуются при приёме, переводе и увольнении сотрудников и при проверках. Мы ведём их точно и в соответствии с Трудовым кодексом РК.", "HR documents are required for hiring, transfers, dismissals and inspections. We keep them accurately and in line with the Labour Code of Kazakhstan.", "Кадрлық құжаттар қызметкерлерді қабылдау, ауыстыру, жұмыстан босату кезінде және тексерулерде талап етіледі. Біз оларды нақты әрі ҚР Еңбек кодексіне сәйкес жүргіземіз."),
            T("Сначала проверяем текущие документы, затем согласуем, какие задачи и процессы вы передаёте нам.", "First we review your current documents, then agree which tasks and processes you hand over to us.", "Алдымен ағымдағы құжаттарды тексеріп, содан кейін бізге қандай міндеттер мен процестерді беретініңізді келісеміз."),
        ],
        "tasks": [
            T("Кадровые документы оформляются от случая к случаю.", "HR documents are prepared only now and then.", "Кадрлық құжаттар анда-санда ресімделеді."),
            T("Нужно оформить приём, перевод или увольнение сотрудника.", "You need to process a hire, transfer or dismissal.", "Қызметкерді қабылдауды, ауыстыруды немесе жұмыстан шығаруды ресімдеу керек."),
            T("Нет единого порядка хранения кадровых данных.", "There is no consistent way to keep employee data.", "Кадрлық деректерді сақтаудың бірыңғай тәртібі жоқ."),
            T("Нужно подготовить документы к проверке.", "You need to prepare documents for an inspection.", "Құжаттарды тексеруге дайындау керек."),
        ],
        "benefits": [
            T("Аккуратно оформленные кадровые документы.", "Properly prepared HR documents.", "Ұқыпты ресімделген кадрлық құжаттар."),
            T("Единый порядок работы с данными сотрудников.", "One consistent way of handling employee data.", "Қызметкерлер деректерімен жұмыстың бірыңғай тәртібі."),
            T("Меньше рутины для руководителя.", "Less routine work for the manager.", "Басшы үшін күнделікті жұмыстың азаюы."),
            T("Кадровые задачи в согласованном и понятном формате.", "HR tasks handled in an agreed, clear format.", "Кадрлық міндеттер келісілген әрі түсінікті форматта."),
        ],
        "included": [
            T("Оформление приёма, перевода и увольнения сотрудников.", "Processing hires, transfers and dismissals.", "Қызметкерлерді қабылдауды, ауыстыруды және жұмыстан шығаруды ресімдеу."),
            T("Подготовка трудовых договоров и приказов.", "Preparing employment contracts and orders.", "Еңбек шарттары мен бұйрықтарды дайындау."),
            T("Ведение кадровой документации.", "Maintaining HR records.", "Кадрлық құжаттаманы жүргізу."),
            T("Учёт отпусков и графиков работы.", "Tracking leave and work schedules.", "Демалыстар мен жұмыс кестелерін есепке алу."),
            T("Консультации по кадровым вопросам.", "Advice on HR questions.", "Кадр мәселелері бойынша кеңестер."),
        ],
        "faq": [
            (T("Можно передать только часть кадровых задач?", "Can I hand over only part of the HR tasks?", "Кадрлық міндеттердің бір бөлігін ғана беруге бола ма?"),
             T("Да. Мы обсуждаем, какие задачи и документы войдут в согласованный объём работы.", "Yes. We agree which tasks and documents are included in the scope of work.",
               "Иә. Келісілген жұмыс көлеміне қандай міндеттер мен құжаттар кіретінін талқылаймыз.")),
            (T("С чего начать?", "Where do we start?", "Неден бастау керек?"),
             T("Расскажите о количестве сотрудников и текущем порядке оформления документов — дальше мы подскажем, что понадобится.",
               "Tell us how many employees you have and how documents are handled now, and we will tell you what is needed next.",
               "Қызметкерлер саны және құжаттарды ресімдеудің қазіргі тәртібі туралы айтыңыз — әрі қарай не қажет екенін айтамыз.")),
        ],
    },
    {
        "slug": "consulting",
        "photo": "1517245386807-bb43f82c33c4",
        "alt": T("Обсуждение задачи на деловой встрече", "Discussing a task at a business meeting", "Іскерлік кездесуде міндетті талқылау"),
        "name": T("Бизнес-консалтинг", "Business consulting", "Бизнес-консалтинг"),
        "lead": T("Анализируем процессы и финансы, находим точки роста и помогаем принимать взвешенные управленческие решения.", "We analyse processes and finances, find growth points and help you make sound management decisions.", "Процестер мен қаржыны талдап, өсу нүктелерін табамыз және салмақты басқару шешімдерін қабылдауға көмектесеміз."),
        "about": [
            T("Консалтинг даёт взгляд со стороны: мы структурируем информацию, оцениваем варианты и предлагаем конкретный план действий.", "Consulting gives you an outside view: we structure the information, weigh the options and propose a concrete action plan.", "Консалтинг сырттан қарауға мүмкіндік береді: ақпаратты жүйелеп, нұсқаларды бағалаймыз және нақты іс-қимыл жоспарын ұсынамыз."),
            T("Вы описываете задачу — мы согласуем тему, формат и ожидаемый результат консультации.", "You describe the task, and we agree the topic, format and expected outcome of the consultation.", "Сіз міндетті сипаттайсыз — біз кеңестің тақырыбын, форматын және күтілетін нәтижесін келісеміз."),
        ],
        "tasks": [
            T("Нужно принять важное управленческое решение.", "You need to make an important management decision.", "Маңызды басқару шешімін қабылдау керек."),
            T("Процессы в компании работают неэффективно.", "Processes in the company are not efficient.", "Компаниядағы процестер тиімсіз жұмыс істейді."),
            T("Бизнес растёт, и нужно выстроить порядок.", "The business is growing and needs structure.", "Бизнес өсуде және тәртіп орнату керек."),
            T("Хочется получить профессиональный взгляд со стороны.", "You want a professional outside view.", "Сырттан кәсіби көзқарас алғыңыз келеді."),
        ],
        "benefits": [
            T("Структурированное понимание ситуации.", "A structured understanding of the situation.", "Жағдайды жүйелі түсіну."),
            T("Варианты решений и их последствия.", "Options and their consequences.", "Шешім нұсқалары және олардың салдары."),
            T("Понятный план следующих шагов.", "A clear plan of next steps.", "Келесі қадамдардың түсінікті жоспары."),
            T("Фокус на вашем запросе и понятных следующих шагах.", "Focus on your request and on clear next steps.", "Сіздің сұрауыңызға және түсінікті келесі қадамдарға назар."),
        ],
        "included": [
            T("Разбор ситуации и уточнение запроса.", "Reviewing the situation and clarifying the request.", "Жағдайды талдау және сұрауды нақтылау."),
            T("Анализ процессов и текущих данных.", "Analysing processes and current data.", "Процестер мен ағымдағы деректерді талдау."),
            T("Обсуждение вариантов решений.", "Discussing possible solutions.", "Шешім нұсқаларын талқылау."),
            T("Рекомендации по следующим шагам.", "Recommendations on the next steps.", "Келесі қадамдар бойынша ұсынымдар."),
            T("Повторные консультации по договорённости.", "Follow-up consultations by agreement.", "Келісім бойынша қайталама кеңестер."),
        ],
        "faq": [
            (T("Можно обратиться по одному вопросу?", "Can I come with just one question?", "Бір сұрақпен жүгінуге бола ма?"),
             T("Да. Разовая консультация — удобный способ познакомиться с нами и решить срочный вопрос.", "Yes. A one-off consultation is a convenient way to get to know us and solve an urgent question.", "Иә. Бір реттік кеңес — бізбен танысып, шұғыл мәселені шешудің ыңғайлы жолы.")),
            (T("Вы работаете дистанционно?", "Do you work remotely?", "Қашықтан жұмыс істейсіз бе?"),
             T("Да. Документы принимаем онлайн, а при необходимости встречаемся в наших офисах: г. Шымкент и г. Сарыагаш.", "Yes. We accept documents online and, if needed, meet at our offices in Shymkent and Saryagash.", "Иә. Құжаттарды онлайн қабылдаймыз, қажет болса кеңселерімізде кездесеміз: Шымкент қ. және Сарыағаш қ.")),
        ],
    },
    {
        "slug": "reporting",
        "photo": "1460925895917-afdab827c52f",
        "alt": T("Графики и показатели финансовой отчётности на экране ноутбука", "Financial report charts and figures on a laptop screen", "Ноутбук экранындағы қаржылық есептілік графиктері мен көрсеткіштері"),
        "name": T("Финансовая отчётность", "Financial reporting", "Қаржылық есептілік"),
        "lead": T("Готовим годовую финансовую отчётность, сверяем показатели и сдаём её в установленные сроки.", "We prepare annual financial statements, reconcile the figures and file them within the deadlines.", "Жылдық қаржылық есептілікті дайындап, көрсеткіштерді салыстырамыз және белгіленген мерзімде тапсырамыз."),
        "about": [
            T("Финансовая отчётность показывает собственнику, банкам и партнёрам реальное положение компании: активы, обязательства, доходы и денежные потоки. Мы готовим её по данным учёта и сверяем показатели между всеми формами.", "Financial statements show owners, banks and partners the company's real position: assets, liabilities, income and cash flows. We prepare them from your accounting data and reconcile the figures across all forms.", "Қаржылық есептілік иесіне, банктерге және серіктестерге компанияның нақты жағдайын көрсетеді: активтер, міндеттемелер, кірістер және ақша ағындары. Біз оны есеп деректері бойынша дайындап, көрсеткіштерді барлық нысандар арасында салыстырамыз."),
            T("Состав и сроки отчётности зависят от формы и размера компании — их мы определяем на первой консультации.", "The set of statements and deadlines depend on the company's legal form and size — we define them at the first consultation.", "Есептіліктің құрамы мен мерзімдері компанияның нысаны мен көлеміне байланысты — оларды алғашқы кеңесте анықтаймыз."),
        ],
        "tasks": [
            T("Нужно подготовить годовую финансовую отчётность.", "You need to prepare annual financial statements.", "Жылдық қаржылық есептілікті дайындау керек."),
            T("Банк или партнёр запросил отчётность компании.", "A bank or partner has asked for your financial statements.", "Банк немесе серіктес компанияның есептілігін сұрады."),
            T("Цифры в учёте и отчётах не сходятся.", "The figures in your books and reports do not agree.", "Есеп пен есептердегі сандар сәйкес келмейді."),
            T("Непонятно, какие формы и в какие сроки сдавать.", "It is unclear which forms are due and when.", "Қандай нысандарды және қандай мерзімде тапсыру керектігі түсініксіз."),
        ],
        "benefits": [
            T("Отчётность, подготовленная по данным учёта.", "Statements prepared from your accounting data.", "Есеп деректері бойынша дайындалған есептілік."),
            T("Сверенные цифры во всех формах.", "Figures reconciled across all forms.", "Барлық нысандарда салыстырылған сандар."),
            T("Сдача в установленные сроки.", "Filing within the required deadlines.", "Белгіленген мерзімде тапсыру."),
            T("Понятная картина финансов для собственника.", "A clear financial picture for the owner.", "Иесі үшін қаржының түсінікті көрінісі."),
        ],
        "included": [
            T("Бухгалтерский баланс.", "Balance sheet.", "Бухгалтерлік баланс."),
            T("Отчёт о прибылях и убытках.", "Income statement.", "Пайда мен залал туралы есеп."),
            T("Отчёт о движении денежных средств.", "Cash flow statement.", "Ақша қаражатының қозғалысы туралы есеп."),
            T("Отчёт об изменениях в капитале и пояснительная записка.", "Statement of changes in equity and explanatory notes.", "Капиталдағы өзгерістер туралы есеп және түсіндірме жазба."),
            T("Консультации по показателям отчётности.", "Advice on the figures in your statements.", "Есептілік көрсеткіштері бойынша кеңестер."),
        ],
        "faq": [
            (T("Можно ли заказать только отчётность без ведения учёта?", "Can I order only the financial statements without bookkeeping?", "Есеп жүргізусіз тек есептілікке тапсырыс беруге бола ма?"),
             T("Да. Сначала смотрим состояние учёта: если данных достаточно, готовим отчётность на их основе, если нет — предлагаем привести учёт в порядок.",
               "Yes. First we look at the state of your books: if the data is sufficient, we prepare the statements from it; if not, we suggest putting the books in order first.",
               "Иә. Алдымен есептің жағдайын қараймыз: деректер жеткілікті болса, солардың негізінде есептілік дайындаймыз, болмаса есепті ретке келтіруді ұсынамыз.")),
            (T("Что нужно для подготовки отчётности?", "What do you need to prepare the statements?", "Есептілікті дайындау үшін не қажет?"),
             T("Данные бухгалтерского учёта за период и основные документы. Точный список подскажем после первой консультации.",
               "Your accounting data for the period and the main documents. We will give you the exact list after the first consultation.",
               "Кезеңдегі бухгалтерлік есеп деректері және негізгі құжаттар. Нақты тізімін алғашқы кеңестен кейін айтамыз.")),
        ],
    },
    {
        "slug": "mfo-license",
        "photo": "1450101499163-c8848c66ca85",
        "alt": T("Подписание документов для лицензирования", "Signing documents for licensing", "Лицензиялауға арналған құжаттарға қол қою"),
        "name": T("Лицензия МФО", "MFO licence", "МҚҰ лицензиясы"),
        "lead": T("Сопровождаем получение лицензии на микрофинансовую деятельность — от подготовки документов до выдачи лицензии.", "We guide you through obtaining a microfinance licence — from preparing documents to receiving the licence.", "Микроқаржылық қызметке лицензия алуды сүйемелдейміз — құжаттарды дайындаудан лицензия берілгенге дейін."),
        "about": [
            T("Микрофинансовая деятельность в Казахстане лицензируется, а требования к заявителю, капиталу, внутренним документам и руководителям строго регламентированы. Ошибка в пакете документов означает отказ и потерю времени.", "Microfinance activity in Kazakhstan requires a licence, and the requirements for the applicant, capital, internal documents and managers are strictly regulated. A mistake in the application package means refusal and lost time.", "Қазақстанда микроқаржылық қызмет лицензияланады, ал өтініш берушіге, капиталға, ішкі құжаттарға және басшыларға қойылатын талаптар қатаң реттелген. Құжаттар топтамасындағы қате бас тартуға және уақыт жоғалтуға әкеледі."),
            T("Мы проверяем соответствие компании требованиям регулятора, готовим полный пакет документов и сопровождаем заявку до получения лицензии.", "We check the company against the regulator's requirements, prepare the full set of documents and support the application until the licence is issued.", "Компанияның реттеуші талаптарына сәйкестігін тексереміз, құжаттардың толық топтамасын дайындаймыз және өтінімді лицензия алынғанға дейін сүйемелдейміз."),
        ],
        "tasks": [
            T("Нужно получить лицензию для новой микрофинансовой организации.", "You need a licence for a new microfinance organisation.", "Жаңа микроқаржы ұйымына лицензия алу керек."),
            T("Действующей компании нужно привести документы в соответствие требованиям.", "An existing company needs to bring its documents in line with the requirements.", "Жұмыс істеп тұрған компанияның құжаттарын талаптарға сәйкестендіру керек."),
            T("Заявку уже вернули с замечаниями.", "Your application has been returned with comments.", "Өтінім ескертулермен қайтарылды."),
            T("Непонятно, какие внутренние документы и политики нужны.", "It is unclear which internal documents and policies are required.", "Қандай ішкі құжаттар мен саясаттар қажет екені түсініксіз."),
        ],
        "benefits": [
            T("Полный пакет документов для подачи.", "A complete application package.", "Тапсыруға арналған құжаттардың толық топтамасы."),
            T("Проверка соответствия требованиям до подачи заявки.", "A compliance check before the application is filed.", "Өтінім берілгенге дейін талаптарға сәйкестікті тексеру."),
            T("Меньше риска отказа и повторной подачи.", "Less risk of refusal and resubmission.", "Бас тарту мен қайта тапсыру тәуекелі азаяды."),
            T("Сопровождение до получения лицензии.", "Support until the licence is issued.", "Лицензия алынғанға дейін сүйемелдеу."),
        ],
        "included": [
            T("Анализ требований к заявителю, капиталу и руководителям.", "Review of the requirements for the applicant, capital and managers.", "Өтініш берушіге, капиталға және басшыларға қойылатын талаптарды талдау."),
            T("Подготовка учредительных и внутренних документов, правил и политик.", "Preparing founding and internal documents, rules and policies.", "Құрылтай және ішкі құжаттарды, қағидалар мен саясаттарды дайындау."),
            T("Формирование и подача пакета документов на лицензию.", "Compiling and filing the licence application package.", "Лицензияға арналған құжаттар топтамасын қалыптастыру және тапсыру."),
            T("Ответы на замечания и доработка документов.", "Responding to comments and revising documents.", "Ескертулерге жауап беру және құжаттарды пысықтау."),
            T("Постановка учёта и отчётности после получения лицензии.", "Setting up accounting and reporting once the licence is granted.", "Лицензия алынғаннан кейін есеп пен есептілікті жолға қою."),
        ],
        "faq": [
            (T("Сколько времени занимает получение лицензии?", "How long does it take to get the licence?", "Лицензия алу қанша уақыт алады?"), T("Срок зависит от готовности компании и рассмотрения заявки регулятором. Реалистичный план мы составляем после проверки ваших документов.", "It depends on how ready the company is and on the regulator's review. We draw up a realistic plan after checking your documents.", "Мерзім компанияның дайындығына және реттеушінің өтінімді қарауына байланысты. Құжаттарыңызды тексергеннен кейін нақты жоспар құрамыз.")),
            (T("Можно ли получить лицензию на уже созданную компанию?", "Can an existing company get the licence?", "Құрылып қойған компанияға лицензия алуға бола ма?"), T("Да, если компания соответствует требованиям. Мы проверим учредительные документы и подскажем, что нужно изменить.", "Yes, if the company meets the requirements. We will check the founding documents and tell you what needs to change.", "Иә, егер компания талаптарға сай болса. Құрылтай құжаттарын тексеріп, нені өзгерту керектігін айтамыз.")),
        ],
    },
    {
        "slug": "company-registration",
        "photo": "1497366216548-37526070297c",
        "alt": T("Офис новой компании", "Office of a new company", "Жаңа компанияның кеңсесі"),
        "name": T("Открытие и закрытие компаний", "Company registration and closure", "Компанияларды ашу және жабу"),
        "lead": T("Регистрируем ТОО и ИП, вносим изменения и проводим ликвидацию компаний — быстро и без лишних визитов.", "We register LLPs and sole proprietorships, make changes and wind up companies — quickly and without unnecessary visits.", "ЖШС мен ЖК-ны тіркейміз, өзгерістер енгіземіз және компанияларды таратамыз — жылдам әрі артық барусыз."),
        "about": [
            T("Правильный старт определяет налоговую нагрузку и учёт на годы вперёд: от выбора формы и видов деятельности до налогового режима. Мы помогаем принять эти решения осознанно.", "The right start shapes your tax burden and accounting for years ahead: from the legal form and activity codes to the tax regime. We help you make these decisions with a clear view.", "Дұрыс бастау салық жүктемесі мен есепті жылдар бойы айқындайды: ұйымдық нысан мен қызмет түрлерінен бастап салық режиміне дейін. Осы шешімдерді саналы қабылдауға көмектесеміз."),
            T("Закрытие компании требует не меньшей аккуратности: нужно рассчитаться с бюджетом, закрыть отчётность и пройти все процедуры ликвидации. Мы ведём этот процесс до исключения компании из реестра.", "Closing a company needs just as much care: settling with the budget, closing the reporting and completing every liquidation procedure. We manage the process until the company is removed from the register.", "Компанияны жабу да мұқияттылықты талап етеді: бюджетпен есеп айырысу, есептілікті жабу және тарату рәсімдерінің барлығынан өту қажет. Бұл процесті компания тізілімнен шығарылғанға дейін жүргіземіз."),
        ],
        "tasks": [
            T("Нужно открыть ТОО или ИП и сразу выбрать правильный налоговый режим.", "You need to set up an LLP or sole proprietorship and choose the right tax regime from day one.", "ЖШС немесе ЖК ашып, бірден дұрыс салық режимін таңдау керек."),
            T("Нужно сменить участников, директора, адрес или виды деятельности.", "You need to change members, the director, the address or activity codes.", "Қатысушыларды, директорды, мекенжайды немесе қызмет түрлерін ауыстыру керек."),
            T("Бизнес больше не ведётся, и компанию нужно закрыть.", "The business has stopped and the company needs to be closed.", "Бизнес жүргізілмейді, компанияны жабу керек."),
            T("Компания долго не сдавала отчётность, и её сложно закрыть.", "The company has not filed reports for a long time and is hard to close.", "Компания ұзақ уақыт есептілік тапсырмаған, оны жабу қиын."),
        ],
        "benefits": [
            T("Регистрация с продуманной структурой и налоговым режимом.", "Registration with a well-considered structure and tax regime.", "Ойластырылған құрылым мен салық режимі бар тіркеу."),
            T("Корректно оформленные изменения.", "Correctly processed changes.", "Дұрыс рәсімделген өзгерістер."),
            T("Ликвидация без долгов и незакрытых обязательств.", "Liquidation with no debts or open obligations left behind.", "Қарыздар мен жабылмаған міндеттемелерсіз тарату."),
            T("Экономия времени на визитах и процедурах.", "Time saved on visits and procedures.", "Барулар мен рәсімдерге кететін уақытты үнемдеу."),
        ],
        "included": [
            T("Консультация по выбору формы, видов деятельности и налогового режима.", "Advice on the legal form, activity codes and tax regime.", "Ұйымдық нысанды, қызмет түрлерін және салық режимін таңдау бойынша кеңес."),
            T("Подготовка учредительных документов и регистрация ТОО или ИП.", "Preparing founding documents and registering an LLP or sole proprietorship.", "Құрылтай құжаттарын дайындау және ЖШС немесе ЖК тіркеу."),
            T("Постановка на учёт по НДС и открытие банковского счёта.", "VAT registration and opening a bank account.", "ҚҚС бойынша есепке қою және банк шотын ашу."),
            T("Регистрация изменений: участники, директор, адрес, виды деятельности.", "Registering changes: members, director, address, activity codes.", "Өзгерістерді тіркеу: қатысушылар, директор, мекенжай, қызмет түрлері."),
            T("Ликвидация ТОО и закрытие ИП с ликвидационной отчётностью.", "Winding up LLPs and closing sole proprietorships, including final reporting.", "ЖШС-ны тарату және ЖК-ны тарату есептілігімен жабу."),
        ],
        "faq": [
            (T("Нужно ли приходить в офис?", "Do I need to come to the office?", "Кеңсеге келу керек пе?"), T("Большинство процедур проходит онлайн с ЭЦП. Если понадобится личное присутствие, мы предупредим заранее.", "Most procedures are done online with an electronic signature. If you need to be present in person, we will let you know in advance.", "Рәсімдердің көбі ЭЦҚ арқылы онлайн өтеді. Жеке қатысу қажет болса, алдын ала ескертеміз.")),
            (T("Можно ли закрыть компанию с долгами по отчётности?", "Can a company with overdue reports be closed?", "Есептілік бойынша берешегі бар компанияны жабуға бола ма?"), T("Да. Сначала восстанавливаем учёт и сдаём недостающую отчётность, затем проводим ликвидацию.", "Yes. First we restore the books and file the missing reports, then carry out the liquidation.", "Иә. Алдымен есепті қалпына келтіріп, жетіспейтін есептілікті тапсырамыз, содан кейін таратамыз.")),
        ],
    },
    {
        "slug": "foreign-investor",
        "photo": "1556761175-5973dc0f32e7",
        "alt": T("Деловая встреча с иностранным партнёром", "Business meeting with a foreign partner", "Шетелдік серіктеспен іскерлік кездесу"),
        "name": T("Компания для иностранного инвестора", "Company for a foreign investor", "Шетелдік инвесторға арналған компания"),
        "lead": T("Готовим компанию для иностранного инвестора под ключ — от регистрации и счёта в банке до учёта и налогов.", "We set up a turnkey company for foreign investors — from registration and a bank account to accounting and tax.", "Шетелдік инвесторға компанияны толық дайындаймыз — тіркеу мен банк шотынан бастап есеп пен салыққа дейін."),
        "about": [
            T("Иностранному инвестору важно быстро и без ошибок начать работу в Казахстане: зарегистрировать компанию, получить идентификационные номера, открыть счёт и правильно встать на налоговый учёт.", "A foreign investor needs to start operating in Kazakhstan quickly and without mistakes: register a company, obtain identification numbers, open an account and register for tax correctly.", "Шетелдік инвесторға Қазақстанда жұмысты тез әрі қатесіз бастау маңызды: компанияны тіркеу, сәйкестендіру нөмірлерін алу, шот ашу және салық есебіне дұрыс тұру."),
            T("Мы берём на себя весь путь: готовим документы, координируем процедуры и с первого дня ведём бухгалтерию и налоги новой компании.", "We handle the whole journey: preparing documents, coordinating procedures and keeping the new company's books and taxes from day one.", "Барлық жолды өзімізге аламыз: құжаттарды дайындаймыз, рәсімдерді үйлестіреміз және жаңа компанияның бухгалтериясы мен салығын алғашқы күннен жүргіземіз."),
        ],
        "tasks": [
            T("Иностранная компания или гражданин хочет открыть бизнес в Казахстане.", "A foreign company or individual wants to start a business in Kazakhstan.", "Шетелдік компания немесе азамат Қазақстанда бизнес ашқысы келеді."),
            T("Нужно получить БИН или ИИН для нерезидента.", "A non-resident needs a BIN or IIN.", "Резидент емеске БСН немесе ЖСН алу керек."),
            T("Документы учредителя выданы за рубежом.", "The founder's documents were issued abroad.", "Құрылтайшының құжаттары шетелде берілген."),
            T("Нужен партнёр, который возьмёт на себя учёт и налоги с первого дня.", "You need a partner to handle accounting and tax from day one.", "Есеп пен салықты алғашқы күннен өз мойнына алатын серіктес керек."),
        ],
        "benefits": [
            T("Компания, готовая к работе в Казахстане.", "A company ready to operate in Kazakhstan.", "Қазақстанда жұмыс істеуге дайын компания."),
            T("Один исполнитель на всех этапах.", "One provider at every stage.", "Барлық кезеңде бір орындаушы."),
            T("Правильный налоговый режим с самого начала.", "The right tax regime from the start.", "Басынан бастап дұрыс салық режимі."),
            T("Учёт и отчётность без пауз после регистрации.", "Accounting and reporting with no gap after registration.", "Тіркеуден кейін үзіліссіз есеп пен есептілік."),
        ],
        "included": [
            T("Консультация по структуре бизнеса и налоговому режиму.", "Advice on the business structure and tax regime.", "Бизнес құрылымы мен салық режимі бойынша кеңес."),
            T("Проверка и подготовка документов учредителя, перевод и легализация.", "Checking and preparing the founder's documents, translation and legalisation.", "Құрылтайшының құжаттарын тексеру және дайындау, аудару және заңдастыру."),
            T("Регистрация ТОО и получение БИН и ИИН для нерезидентов.", "Registering an LLP and obtaining a BIN and IIN for non-residents.", "ЖШС тіркеу және резидент еместерге БСН мен ЖСН алу."),
            T("Открытие банковского счёта и постановка на налоговый учёт.", "Opening a bank account and tax registration.", "Банк шотын ашу және салық есебіне қою."),
            T("Ведение бухгалтерии, налогов и кадров после запуска.", "Accounting, tax and HR after the launch.", "Іске қосылғаннан кейін бухгалтерияны, салықты және кадрларды жүргізу."),
        ],
        "faq": [
            (T("Обязательно ли инвестору приезжать в Казахстан?", "Does the investor have to come to Kazakhstan?", "Инвесторға Қазақстанға келу міндетті ме?"), T("Часть процедур можно пройти по доверенности. Какие шаги потребуют личного присутствия, зависит от ситуации — мы скажем об этом заранее.", "Some procedures can be done under a power of attorney. Which steps need you in person depends on the situation — we will tell you in advance.", "Рәсімдердің бір бөлігін сенімхат арқылы өтуге болады. Қандай қадамдар жеке қатысуды талап ететіні жағдайға байланысты — бұл туралы алдын ала айтамыз.")),
            (T("Можно ли открыть компанию со 100% иностранным участием?", "Can a company be 100% foreign-owned?", "100% шетелдік қатысуы бар компания ашуға бола ма?"), T("В большинстве сфер — да. Ограничения есть в отдельных отраслях, их мы проверяем на первой консультации.", "In most sectors, yes. Some industries have restrictions, which we check at the first consultation.", "Көптеген салаларда — иә. Кейбір салаларда шектеулер бар, оларды алғашқы кеңесте тексереміз.")),
        ],
    },
]

TITLE_SUFFIX = " — GYG ACADEMY"
MARK = ('<img class="brand-logo-icon" src="../assets/gyg-academy-symbol.png" alt="" width="38" height="38" style="object-fit:contain"><span class="brand-name"><span class="brand-open">GYG Academy</span></span>')


def e(value):
    return html.escape(value, quote=True)


def versions():
    index = (ROOT / "index.html").read_text(encoding="utf-8")
    found = dict(re.findall(r'"((?:theme\.css|i18n\.js|script\.js|contact-config\.js))\?v=([^"]+)"', index))
    missing = {"theme.css", "i18n.js", "script.js", "contact-config.js"} - set(found)
    if missing:
        sys.exit(f"index.html has no ?v= for {sorted(missing)} — run scripts/bump-version.py first")
    return found


def shared_chrome():
    index = (ROOT / "index.html").read_text(encoding="utf-8")
    fonts = re.search(r'<link href="https://fonts\.googleapis\.com/css2[^"]+" rel="stylesheet">', index).group(0)
    footer = re.search(r'<footer class="footer">.*?</footer>', index, re.S).group(0)
    fab = re.search(r'<div class="contact-fab">.*?</button></div>', index, re.S).group(0)
    mobile = re.search(r'<nav class="mobile-bar".*?</nav>', index, re.S).group(0)
    # Links that point into the home page need the ../index.html prefix.
    footer = re.sub(r'href="#(contact|about|services|why-us|advantages|process|faq)"', r'href="../index.html#\1"', footer)
    footer = footer.replace('href="services/', 'href="')
    footer = footer.replace('href="privacy.html"', 'href="../privacy.html"')
    footer = footer.replace('src="assets/', 'src="../assets/')
    fab = fab.replace('src="assets/', 'src="../assets/')
    mobile = mobile.replace('href="#contact"', 'href="../index.html#contact"')
    return fonts, footer, fab, mobile


def page(service, others, v):
    fonts, footer, fab, mobile = shared_chrome()
    slug = service["slug"]
    name, lead = service["name"][0], service["lead"][0]
    request_link = f"../index.html?service={slug}#contact"
    photo = service["photo"]
    img = (f'<img src="{PHOTO.format(photo, 1400, 860)}" srcset="{PHOTO.format(photo, 800, 492)} 800w, {PHOTO.format(photo, 1400, 860)} 1400w" '
           f'sizes="(max-width: 860px) 100vw, 1200px" alt="{e(service["alt"][0])}" width="1400" height="860" fetchpriority="high" decoding="async">')
    li = lambda items: "".join(f"<li>{e(x[0])}</li>" for x in items)  # noqa: E731
    steps = "".join(f'<li class="step reveal"><span class="step-no">0{i + 1}</span><h3>{e(t)}</h3><p>{e(d)}</p></li>' for i, (t, d) in enumerate(STEPS))
    faq = "".join(f'<details><summary>{e(q[0])}<span aria-hidden="true">+</span></summary><p>{e(a[0])}</p></details>'
                  for q, a in service["faq"] + [(L["cost_q"], L["cost_a"])])
    other_cards = "".join(
        f'<a class="svc-mini" href="{o["slug"]}.html"><img src="{PHOTO.format(o["photo"], 480, 300)}" alt="" width="480" height="300" loading="lazy" decoding="async">'
        f'<span><strong>{e(o["name"][0])}</strong><span class="svc-more">{e(L["more"][0])} <span aria-hidden="true">→</span></span></span></a>' for o in others)
    head_scripts = (f'  <script src="../contact-config.js?v={v["contact-config.js"]}" defer></script>\n'
                    f'  <script src="../i18n-services.js?v={v["i18n.js"]}" defer></script>\n'
                    f'  <script src="../i18n.js?v={v["i18n.js"]}" defer></script>\n'
                    f'  <script src="../script.js?v={v["script.js"]}" defer></script>\n')
    return f"""<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#F2FAFF">
  <meta name="description" content="{e(lead)}">
  <meta property="og:title" content="{e(name + TITLE_SUFFIX)}">
  <meta property="og:description" content="{e(lead)}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="{PHOTO.format(photo, 1200, 630)}">
  <title>{e(name + TITLE_SUFFIX)}</title>
  <link rel="icon" href="../assets/gyg-academy-symbol.png" type="image/png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  {fonts}
  <link rel="stylesheet" href="../theme.css?v={v["theme.css"]}">
  <script>document.documentElement.classList.add("js");</script>
{head_scripts}</head>
<body class="service-page" id="top">
  <a class="skip-link" href="#main-content">Перейти к содержимому</a>
  <header class="header">
    <div class="container nav-wrap">
      <a class="brand" href="../index.html" aria-label="GYG ACADEMY — на главную">{MARK}</a>
      <button class="menu-toggle" type="button" aria-label="Открыть меню" aria-expanded="false" aria-controls="primary-navigation"><span></span><span></span></button>
      <nav class="nav" id="primary-navigation" aria-label="Главная навигация">
        <a href="../index.html#about">О компании</a><a href="../index.html#services" class="active">Услуги</a><a href="../index.html#advantages">Почему мы</a><a href="../index.html#process">Этапы</a><a href="../index.html#faq">FAQ</a><a href="reporting.html">Финотчётность</a>
        <a class="nav-contact-link" href="../index.html#contact">Контакты <span>↗</span></a>
      </nav>
      <a class="nav-cta" data-whatsapp-link href="https://wa.me/77075885577" target="_blank" rel="noopener noreferrer" aria-label="Написать в WhatsApp" data-wa-text="Здравствуйте! Хочу получить консультацию по услуге:" data-wa-topic="{e(name)}"><svg class="nav-cta-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.2a9.7 9.7 0 0 0-8.3 14.7L2.3 21.8l5-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.8 2c0 1.2.9 2.3 1 2.5.1.2 1.7 2.6 4.1 3.6 1.5.7 2.1.7 2.9.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.4-.2z"/></svg><span class="nav-cta-text">WhatsApp</span></a>
      <div class="language-switcher lang-seg" data-lang-switcher role="group" aria-label="Язык · Тіл · Language"><button type="button" data-language="ru" lang="ru" aria-pressed="true" aria-label="Русский (RU)" title="Русский">RU</button><button type="button" data-language="kk" lang="kk" aria-pressed="false" aria-label="Қазақша (KZ)" title="Қазақша">KZ</button><button type="button" data-language="en" lang="en" aria-pressed="false" aria-label="English (EN)" title="English">EN</button></div>
    </div>
  </header>

  <main id="main-content">
    <section class="svc-hero">
      <div class="container">
        <nav class="breadcrumbs" aria-label="{e(L["crumbs"][0])}"><a href="../index.html">{e(L["home"][0])}</a><span aria-hidden="true">/</span><a href="../index.html#services">{e(L["services"][0])}</a><span aria-hidden="true">/</span><span aria-current="page">{e(name)}</span></nav>
        <div class="svc-hero-grid">
          <div class="svc-hero-copy">
            <div class="eyebrow"><span class="eyebrow-dot"></span> {e(L["eyebrow"][0])}</div>
            <h1 class="svc-h1"><span class="h1-line"><span>{e(name)}</span></span></h1>
            <p class="hero-lead svc-lead">{e(lead)}</p>
            <div class="hero-actions"><a class="button button-primary" data-whatsapp-link href="https://wa.me/77075885577" target="_blank" rel="noopener noreferrer" data-wa-text="Здравствуйте! Хочу получить консультацию по услуге:" data-wa-topic="{e(name)}">{e(L["request"][0])} <span>↗</span></a><a class="button button-outline" href="../index.html#services">{e(L["all"][0])} <span>←</span></a></div>
          </div>
        </div>
        <div class="svc-photo">{img}</div>
      </div>
    </section>

    <section class="section svc-section">
      <div class="container svc-two">
        <div class="reveal"><div class="section-label"><span>{e(L["about"][0])}</span><span class="label-line"></span></div></div>
        <div class="svc-about reveal">{"".join(f"<p>{e(p[0])}</p>" for p in service["about"])}</div>
      </div>
    </section>

    <section class="section svc-section svc-alt">
      <div class="container svc-cols">
        <div class="svc-box reveal"><h2>{e(L["tasks"][0])}</h2><ul class="svc-list svc-list-q">{li(service["tasks"])}</ul></div>
        <div class="svc-box reveal"><h2>{e(L["benefits"][0])}</h2><ul class="svc-list svc-list-check">{li(service["benefits"])}</ul></div>
      </div>
    </section>

    <section class="section svc-section">
      <div class="container">
        <div class="reveal"><div class="section-label"><span>{e(L["process"][0])}</span><span class="label-line"></span></div></div>
        <ol class="steps svc-steps">{steps}</ol>
      </div>
    </section>

    <section class="section svc-section svc-alt">
      <div class="container svc-two">
        <div class="reveal"><h2 class="svc-h2">{e(L["included"][0])}</h2><p class="svc-note">{e(L["scope"][0])}</p></div>
        <ul class="svc-list svc-list-check svc-included reveal">{li(service["included"])}</ul>
      </div>
    </section>

    <section class="section svc-section faq">
      <div class="container faq-grid">
        <div class="faq-heading reveal"><h2 class="svc-h2">{e(L["faq"][0])}</h2></div>
        <div class="faq-list reveal">{faq}</div>
      </div>
    </section>

    <section class="svc-cta">
      <div class="container svc-cta-inner reveal">
        <div><h2>{e(L["cta_title"][0])}</h2><p>{e(L["cta_text"][0])}</p></div>
        <div class="svc-cta-side">
          <a class="button button-primary" data-whatsapp-link href="https://wa.me/77075885577" target="_blank" rel="noopener noreferrer" data-wa-text="Здравствуйте! Хочу получить консультацию по услуге:" data-wa-topic="{e(name)}">{e(L["request"][0])} <span>↗</span></a>
          <div class="svc-contacts"><strong>{e(L["contacts"][0])}</strong><a href="tel:+77075885577">+7 (707) 588-55-77</a><a href="tel:+77778666050">+7 (777) 866-60-50</a><a href="mailto:info.gygacademy@gmail.com">info.gygacademy@gmail.com</a><a data-whatsapp-link href="https://wa.me/77075885577" target="_blank" rel="noopener noreferrer">WhatsApp</a><a href="https://2gis.kz/shymkent/geo/22659371324124782" target="_blank" rel="noopener noreferrer">{e(L["address"][0])}</a><a href="https://2gis.kz/geo/70030077151365355" target="_blank" rel="noopener noreferrer">{e(L["address2"][0])}</a></div>
        </div>
      </div>
    </section>

    <section class="section svc-section">
      <div class="container">
        <div class="svc-others-head reveal"><h2 class="svc-h2">{e(L["others"][0])}</h2><a class="text-link" href="../index.html#services">{e(L["all"][0])} <span>↗</span></a></div>
        <div class="svc-others reveal">{other_cards}</div>
      </div>
    </section>
  </main>

  {footer}
  {mobile}
  {fab}
</body>
</html>
"""


def translations():
    entries = {}
    def add(triple):
        ru, en, kk = triple
        entries[ru] = (en, kk)
    for value in L.values():
        add(value)
    for service in SERVICES:
        for key in ("alt", "name", "lead"):
            add(service[key])
        ru, en, kk = service["name"]
        add((ru + TITLE_SUFFIX, en + TITLE_SUFFIX, kk + TITLE_SUFFIX))
        for group in ("about", "tasks", "benefits", "included"):
            for item in service[group]:
                add(item)
        for q, a in service["faq"]:
            add(q)
            add(a)
    lines = ["// Generated by scripts/build-service-pages.py — edit the text there, not here.",
             "// Strings of the service pages; i18n.js merges them into its dictionary.",
             "window.OC_EXTRA_TRANSLATIONS = {"]
    for ru, (en, kk) in entries.items():
        lines.append(f"    {json.dumps(ru, ensure_ascii=False)}: {{ en: {json.dumps(en, ensure_ascii=False)}, kk: {json.dumps(kk, ensure_ascii=False)} }},")
    lines.append("};")
    return "\n".join(lines) + "\n"


def main():
    v = versions()
    OUT.mkdir(exist_ok=True)
    for service in SERVICES:
        # Three neighbouring services, so the grid of three stays full.
        i = SERVICES.index(service)
        others = [SERVICES[(i + k) % len(SERVICES)] for k in (1, 2, 3)]
        (OUT / f"{service['slug']}.html").write_text(page(service, others, v), encoding="utf-8")
    (ROOT / "i18n-services.js").write_text(translations(), encoding="utf-8")
    print(f"Built {len(SERVICES)} service pages in services/ and i18n-services.js")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
