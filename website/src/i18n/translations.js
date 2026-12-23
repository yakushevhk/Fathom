export { LANGS, DEFAULT_LANG } from './langnav.js';

export const translations = {
  "archive": {
    "banner": {
      "en": "ARCHIVE: This project is frozen, suspended, and has been renamed to O [Oxygen] Agent.",
      "ru": "ARCHIVE: проект заморожен, приостановлен и переименован в O [Oxygen] Agent."
    }
  },
  "site": {
    "home_title": {
      "en": "[ARCHIVE] Fathom — now O [Oxygen] Agent",
      "ru": "[ARCHIVE] Fathom — теперь O [Oxygen] Agent",
    },
    "home_desc": {
      "en": "ARCHIVE: Fathom is frozen, suspended, and has been renamed to O [Oxygen] Agent. This site remains a historical reference for the autonomous AI worker runtime.",
      "ru": "ARCHIVE: проект Fathom заморожен, приостановлен и переименован в O [Oxygen] Agent. Этот сайт сохранён как историческая справка о runtime автономных ИИ-воркеров."
    }
  },
  "video": {
    "eyebrow": { "en": "Interactive Showreel", "ru": "Интерактивный шоурил" },
    "title": { "en": "8 minutes. 15 scenarios.<br /><em class=\"it\">Autonomous AI workers in action.</em>", "ru": "8 минут. 15 сценариев.<br /><em class=\"it\">Автономные ИИ-воркеры в действии.</em>" },
    "desc": { "en": "Every Fathom autonomous AI worker in action — from SDR outbound and market intelligence to computer use and 2FA takeover. 60fps, 4K-ready, white backdrop. Full interactive demo at <a href=\"/demo\" class=\"link-underline\" style=\"color:var(--accent);\">/demo</a>.", "ru": "Каждый автономный ИИ-воркер Fathom в действии — от исходящих продаж и анализа рынка до работы с компьютером и обхода 2FA. 60fps, 4K, чистый фон. Полное интерактивное демо на <a href=\"/demo\" class=\"link-underline\" style=\"color:var(--accent);\">/demo</a>." },
    "nowPlaying": { "en": "Currently Playing:", "ru": "Сейчас играет:" },
    "intro": { "en": "Introduction", "ru": "Вступление" },
    "runDemo": { "en": "Run in Demo →", "ru": "Запустить в демо →" },
    "chipScenarios": { "en": "15 scenarios", "ru": "15 сценариев" },
    "speed": { "en": "Speed:", "ru": "Скорость:" },
    "tryDemo": { "en": "▶ View archived demo", "ru": "▶ Смотреть архивное демо" },
    "browseDeck": { "en": "Browse the slide deck", "ru": "Открыть слайд-деку" },
    "tlTitle": { "en": "Interactive Timeline", "ru": "Интерактивная шкала" },
    "tlHint": { "en": "Click any segment to jump", "ru": "Нажмите на сегмент для перехода" },
    "segIntro": { "en": "Intro", "ru": "Вступление" },
    "segOutro": { "en": "Outro", "ru": "Финал" },
    "catAll": { "en": "All Scenarios", "ru": "Все сценарии" },
    "catGrowth": { "en": "Sales & Growth", "ru": "Продажи и рост" },
    "catResearch": { "en": "Research & Intel", "ru": "Исследования и аналитика" },
    "catOps": { "en": "Dev & Operations", "ru": "Разработка и операции" },
    "catSecurity": { "en": "Security & Governance", "ru": "Безопасность и управление" },
    "allWorkers": { "en": "All 15 workers", "ru": "Все 15 воркеров" },
    "inShowreel": { "en": "in the showreel", "ru": "в шоуриле" },
    "jumpVideo": { "en": "▶ Jump to Video", "ru": "▶ Перейти к видео" },
    "liveDemo": { "en": "⚡ Live Demo", "ru": "⚡ Живое демо" },
    "lbClose": { "en": "Close", "ru": "Закрыть" },
    "lbJump": { "en": "▶ Jump in video", "ru": "▶ Перейти в видео" },
    "lbTry": { "en": "Try in Demo", "ru": "Попробовать в демо" },
    "deckTitle": { "en": "Interactive slide deck", "ru": "Интерактивная слайд-дека" },
    "deckDesc": { "en": "42 pages covering every scenario, architecture detail, and benchmark — rendered as an interactive HTML presentation.", "ru": "42 страницы со всеми сценариями, деталями архитектуры и бенчмарками — в виде интерактивной HTML-презентации." },
    "deckLive": { "en": "▶ Live demo", "ru": "▶ Живое демо" },
    "deckBrowse": { "en": "Browse the deck", "ru": "Открыть деку" },
    "sc_sdr_name": { "en": "Sales Outbound SDR", "ru": "Исходящие продажи (SDR)" },
    "sc_sdr_role": { "en": "Lead Generation", "ru": "Генерация лидов" },
    "sc_sdr_desc": { "en": "Discover 50+ verified CISO contacts at London fintech firms. SMTP validation, CRM push, zero bounces.", "ru": "Находит 50+ верифицированных контактов CISO в лондонских финтех-компаниях. SMTP-валидация, отправка в CRM, ноль баунсов." },
    "sc_intel_name": { "en": "Market Intelligence", "ru": "Рыночная разведка" },
    "sc_intel_role": { "en": "Competitive Research", "ru": "Конкурентное исследование" },
    "sc_intel_desc": { "en": "Track 15 competitors across fintech. Real-time alerts on pricing shifts, feature launches, exec hires.", "ru": "Отслеживает 15 конкурентов в финтехе. Оповещения в реальном времени о смене цен, запуске фич и найме руководителей." },
    "sc_onboard_name": { "en": "Onboarding Agent", "ru": "Агент онбординга" },
    "sc_onboard_role": { "en": "Client Setup", "ru": "Настройка клиента" },
    "sc_onboard_desc": { "en": "Provision API keys, configure webhooks, validate payloads in isolated sandbox REPL.", "ru": "Выдаёт API-ключи, настраивает вебхуки, проверяет payload'ы в изолированной sandbox REPL." },
    "sc_finance_name": { "en": "Finance Ops", "ru": "Финансовые операции" },
    "sc_finance_role": { "en": "Invoice Processing", "ru": "Обработка счетов" },
    "sc_finance_desc": { "en": "Ingest 500 PDF invoices. 3-way match: PO / Receipt / Invoice. QuickBooks sync.", "ru": "Обрабатывает 500 PDF-счетов. Трёхсторонняя сверка: заказ / приёмка / счёт. Синхронизация с QuickBooks." },
    "sc_devops_name": { "en": "Software Maintainer", "ru": "Сопровождение ПО" },
    "sc_devops_role": { "en": "Bug Triage", "ru": "Разбор багов" },
    "sc_devops_desc": { "en": "Triage Sentry errors. Map 240+ file repos, sandbox repro, fix + test + PR.", "ru": "Разбирает ошибки Sentry. Картирует репозитории на 240+ файлов, воспроизводит в sandbox, фикс + тест + PR." },
    "sc_legal_name": { "en": "Compliance Auditor", "ru": "Аудитор комплаенса" },
    "sc_legal_role": { "en": "Legal Risk", "ru": "Юридический риск" },
    "sc_legal_desc": { "en": "Audit 200 vendor MSAs for GDPR. Parallel ingestion across 5 analysts.", "ru": "Аудирует 200 соглашений MSA поставщиков на соответствие GDPR. Параллельная обработка 5 аналитиками." },
    "sc_orch_name": { "en": "Orchestrator", "ru": "Оркестратор" },
    "sc_orch_role": { "en": "Swarm Coordinator", "ru": "Координатор роя" },
    "sc_orch_desc": { "en": "Decompose research tasks, spawn sub-agents, parallel dispatch, synthesize, verify.", "ru": "Разбивает задачи исследования, создаёт субагентов, параллельно распределяет, синтезирует, проверяет." },
    "sc_inbox_name": { "en": "Inbox Manager", "ru": "Менеджер входящих" },
    "sc_inbox_role": { "en": "Email Intelligence", "ru": "Анализ почты" },
    "sc_inbox_desc": { "en": "Process 1,000+ emails/day. Auto-categorize, priority triage, CRM sync.", "ru": "Обрабатывает 1000+ писем в день. Автокатегоризация, приоритизация, синхронизация с CRM." },
    "sc_lead_name": { "en": "Lead Audit Report", "ru": "Отчёт аудита лидов" },
    "sc_lead_role": { "en": "Data QA", "ru": "QA данных" },
    "sc_lead_desc": { "en": "Audit 10,000 leads. Deduplicate, validate emails, generate compliance-ready reports.", "ru": "Аудирует 10 000 лидов. Дедупликация, валидация email, отчёты для комплаенса." },
    "sc_graph_name": { "en": "Entity Knowledge Graph", "ru": "Граф знаний сущностей" },
    "sc_graph_role": { "en": "Relationship Mapping", "ru": "Картирование связей" },
    "sc_graph_desc": { "en": "Extract entities from 500+ docs. Build knowledge graph with SQLite FTS5.", "ru": "Извлекает сущности из 500+ документов. Строит граф знаний на SQLite FTS5." },
    "sc_vault_name": { "en": "Security Vault", "ru": "Хранилище секретов" },
    "sc_vault_role": { "en": "Credential Governance", "ru": "Управление учётными данными" },
    "sc_vault_desc": { "en": "AES-256-GCM vault. Fail-closed policy engine. Every tool call audited.", "ru": "Хранилище AES-256-GCM. Политика fail-closed. Каждый вызов инструмента аудируется." },
    "sc_outreach_name": { "en": "Outreach Dispatcher", "ru": "Диспетчер аутрича" },
    "sc_outreach_role": { "en": "Campaign Automation", "ru": "Автоматизация кампаний" },
    "sc_outreach_desc": { "en": "Multi-channel campaigns. Personalize at scale: email, LinkedIn, phone.", "ru": "Многоканальные кампании. Персонализация масштабно: email, LinkedIn, телефон." },
    "sc_fleet_name": { "en": "Agency Fleet Manager", "ru": "Менеджер флота агентства" },
    "sc_fleet_role": { "en": "Multi-Client Ops", "ru": "Мультиклиентские операции" },
    "sc_fleet_desc": { "en": "Manage 15+ client accounts. Isolated worker fleets, SLA tracking.", "ru": "Управляет 15+ клиентскими аккаунтами. Изолированные флоты воркеров, контроль SLA." },
    "sc_computer_name": { "en": "Computer Use", "ru": "Работа за компьютером" },
    "sc_computer_role": { "en": "Desktop Automation", "ru": "Автоматизация десктопа" },
    "sc_computer_desc": { "en": "Browser CDP control. Click, type, navigate SaaS UIs. 2FA human takeover.", "ru": "Управление браузером через CDP. Клик, ввод, навигация по SaaS-интерфейсам. Передача 2FA человеку." }
  },
  "nav": {
    "product": {
      "en": "Product",
      "ru": "Продукт"
    },
    "solutions": {
      "en": "Solutions",
      "ru": "Решения"
    },
    "whitepaper": {
      "en": "Whitepaper",
      "ru": "Белая книга"
    },
    "pricing": {
      "en": "Pricing",
      "ru": "Цены"
    },
    "vsPython": {
      "en": "Fathom vs. Python",
      "ru": "Fathom vs Python"
    },
    "features": {
      "en": "Workers",
      "ru": "Воркеры"
    },
    "how": {
      "en": "How It Works",
      "ru": "Как работает"
    },
    "usecases": {
      "en": "Capabilities",
      "ru": "Возможности"
    },
    "docs": {
      "en": "Documentation",
      "ru": "Документация"
    },
    "architecture": {
      "en": "Architecture",
      "ru": "Архитектура"
    },
    "github": {
      "en": "GitHub",
      "ru": "GitHub"
    },
    "cta": {
      "en": "View archive",
      "ru": "Открыть архив"
    },
    "menu": {
      "en": "Menu",
      "ru": "Меню"
    },
    "benchmarks": {
      "en": "Benchmarks",
      "ru": "Бенчмарки"
    },
    "tools": {
      "en": "Tools",
      "ru": "Инструменты"
    },
    "memory": {
      "en": "Memory",
      "ru": "Память"
    },
    "api": {
      "en": "API",
      "ru": "API"
    },
    "tui": {
      "en": "TUI",
      "ru": "TUI"
    },
    "bot": {
      "en": "Fathom Bot",
      "ru": "Fathom Bot"
    },
    "profiles": {
      "en": "Profiles",
      "ru": "Профили"
    },
    "research": {
      "en": "Research",
      "ru": "Исследование"
    },
    "playground": {
      "en": "Repository",
      "ru": "Репозиторий"
    },
    "security": {
      "en": "Security",
      "ru": "Безопасность"
    },
    "integrations": {
      "en": "Integrations",
      "ru": "Интеграции"
    },
    "skipToContent": { "en": "Skip to content", "ru": "Перейти к содержимому" }
  },
  "footer": {
    "desc": {
      "en": "ARCHIVE: O [Oxygen] Agent, formerly Fathom, is frozen and retained only as a historical reference.",
      "ru": "ARCHIVE: O [Oxygen] Agent, ранее Fathom, заморожен и сохранён только как историческая справка."
    },
    "product": {
      "en": "Product",
      "ru": "Продукт"
    },
    "resources": {
      "en": "Resources",
      "ru": "Ресурсы"
    },
    "company": {
      "en": "Company",
      "ru": "Компания"
    },
    "features": {
      "en": "Worker capabilities",
      "ru": "Возможности воркеров"
    },
    "how": {
      "en": "How It Works",
      "ru": "Как работает"
    },
    "usecases": {
      "en": "Use Cases",
      "ru": "Кейсы"
    },
    "pricing": {
      "en": "Pricing",
      "ru": "Цены"
    },
    "documentation": {
      "en": "Documentation",
      "ru": "Документация"
    },
    "api": {
      "en": "API Reference",
      "ru": "Справочник API"
    },
    "blog": {
      "en": "Blog",
      "ru": "Блог"
    },
    "changelog": {
      "en": "Changelog",
      "ru": "Изменения"
    },
    "about": {
      "en": "About",
      "ru": "О нас"
    },
    "careers": {
      "en": "Careers",
      "ru": "Вакансии"
    },
    "contact": {
      "en": "Archive policy",
      "ru": "Политика архива"
    },
    "privacy": {
      "en": "Privacy",
      "ru": "Конфиденциальность"
    },
    "rights": {
      "en": "© 2026 O [Oxygen] Agent — archived Fathom project. IP Yakushev German Konstantinovich. Tashkent, Uzbekistan.",
      "ru": "© 2026 O [Oxygen] Agent — архивный проект Fathom. ИП Якушев Герман Константинович. Ташкент, Узбекистан."
    },
    "cli": {
      "en": "CLI Reference",
      "ru": "CLI-справка"
    },
    "install": {
      "en": "Installation",
      "ru": "Установка"
    },
    "osint": {
      "en": "OSINT Playbook",
      "ru": "Руководство по OSINT"
    },
    "tui": {
      "en": "Terminal UI",
      "ru": "Терминальный интерфейс"
    },
    "profiles": {
      "en": "Profiles",
      "ru": "Профили"
    },
    "research": {
      "en": "Research workflow",
      "ru": "Исследовательский сценарий"
    },
    "dashboard": {
      "en": "Dashboard",
      "ru": "Дашборд"
    },
    "mcp": {
      "en": "MCP",
      "ru": "MCP"
    },
    "demo": {
      "en": "Live demo",
      "ru": "Живое демо"
    },
    "video": {
      "en": "Video showreel",
      "ru": "Видео-шоурил"
    },
    "playground": {
      "en": "Source explorer",
      "ru": "Обозреватель исходного кода"
    },
    "source": {
      "en": "Source &amp; tools",
      "ru": "Код и инструменты"
    }
  },
  "arch": {
    "badge": {
      "en": "Architecture",
      "ru": "Архитектура"
    },
    "hero_title": {
      "en": "Engineered for Scale",
      "ru": "Создано для масштаба"
    },
    "hero_subtitle": {
      "en": "13 workspace crates, hierarchical coordination, durable sessions, and production-grade persistence",
      "ru": "13 крейтов рабочего пространства, иерархическая координация, долговечные сессии и надёжное хранение"
    },
    "docs": {
      "en": "Read the technical docs",
      "ru": "Читать техническую документацию"
    },
    "explore": {
      "en": "Explore modules",
      "ru": "Изучить модули"
    },
    "statCrates": {
      "en": "workspace crates",
      "ru": "крейтов воркспейса"
    },
    "statTools": {
      "en": "built-in + browser & computer tools",
      "ru": "встроенных + браузерных и компьютерных инструментов"
    },
    "statSearch": {
      "en": "search backends",
      "ru": "поисковых бэкендов"
    },
    "statAgents": {
      "en": "parallel agents max",
      "ru": "макс. параллельных агентов"
    },
    "overview_label": {
      "en": "System Overview",
      "ru": "Обзор системы"
    },
    "figCoordinator": {
      "en": "Fig 2.1 — Swarm Coordinator: Tokio JoinSet DAG execution across 4 parallel CPU worker pods with fair-share token budgeting and disk-spill memory scaling.",
      "ru": "Рис. 2.1 — Координатор роя: исполнение DAG через Tokio JoinSet на 4 параллельных CPU-воркерах с fair-share бюджетированием токенов и масштабированием памяти через вытеснение на диск."
    },
    "title": {
      "en": "One runtime, every interface",
      "ru": "Один рантайм — любой интерфейс"
    },
    "subtitle": {
      "en": "Each layer is purpose-built. Together they form a self-hosted runtime for planning, delegation, tools, memory, governance, and operator interfaces.",
      "ru": "Каждый слой создан под свою задачу. Вместе они образуют рантайм в вашем контуре для планирования, делегирования, инструментов, памяти, управления и интерфейсов оператора."
    },
    "core_label": {
      "en": "Core",
      "ru": "Ядро"
    },
    "core_desc": {
      "en": "Config & bootstrap",
      "ru": "Конфиг и запуск"
    },
    "llm_label": {
      "en": "LLM",
      "ru": "LLM"
    },
    "llm_desc": {
      "en": "Provider abstraction",
      "ru": "Абстракция провайдера"
    },
    "agent_label": {
      "en": "Agent",
      "ru": "Агент"
    },
    "agent_desc": {
      "en": "Agent orchestration",
      "ru": "Оркестрация агентов"
    },
    "tools_label": {
      "en": "Tools",
      "ru": "Инструменты"
    },
    "tools_desc": {
      "en": "Built-in tools plus optional CDP and computer services",
      "ru": "Встроенные инструменты и опциональные CDP и компьютерные сервисы"
    },
    "mcp_label": {
      "en": "MCP",
      "ru": "MCP"
    },
    "mcp_desc": {
      "en": "Client and server integration",
      "ru": "Интеграция клиента и сервера"
    },
    "pers_label": {
      "en": "Persistence",
      "ru": "Хранение"
    },
    "pers_desc": {
      "en": "SQLite WAL",
      "ru": "SQLite WAL"
    },
    "server_label": {
      "en": "Server",
      "ru": "Сервер"
    },
    "server_desc": {
      "en": "SSE event stream",
      "ru": "Поток событий SSE"
    },
    "tui_label": {
      "en": "TUI",
      "ru": "TUI"
    },
    "tui_desc": {
      "en": "Terminal interface",
      "ru": "Терминальный интерфейс"
    },
    "memory_label": {
      "en": "Memory",
      "ru": "Память"
    },
    "memory_desc": {
      "en": "Semantic storage",
      "ru": "Семантическое хранилище"
    }
  },
  "arch_mod": {
    "label": {
      "en": "Deep Dive",
      "ru": "Подробнее"
    },
    "title": {
      "en": "14 pillars of the architecture",
      "ru": "14 столпов архитектуры"
    },
    "m1t": {
      "en": "Multi-Agent Orchestration",
      "ru": "Мультиагентная оркестрация"
    },
    "m1d": {
      "en": "A coordinator decomposes complex goals into parallel sub-tasks. Specialized workers can research, write code, use configured computer tools, and synthesize a structured result.",
      "ru": "Координатор разбивает сложные задачи на параллельные подзадачи. Специализированные воркеры одновременно выполняют исследования, пишут код и работают за компьютером, затем синтезируя единый структурированный результат."
    },
    "m1tag": {
      "en": "Coordinator → Researcher × N → Writer",
      "ru": "Координатор → Исследователи × N → Автор"
    },
    "m2t": {
      "en": "Context Management",
      "ru": "Управление контекстом"
    },
    "m2d": {
      "en": "Two-phase compaction keeps context windows clean: micro-deduplication removes redundant tool outputs, then LLM-powered summarization compresses long histories. An anti-thrashing cooldown prevents rapid token oscillation between turns.",
      "ru": "Двухфазное сжатие держит контекст чистым: микродедупликация убирает избыточные выводы инструментов, затем суммаризация с помощью LLM сжимает длинную историю. Защита от частых колебаний предотвращает быстрые изменения объёма токенов между ходами."
    },
    "m2tag": {
      "en": "Micro dedup → LLM summarize → Cooldown",
      "ru": "Микродедуп → Суммаризация LLM → Защита от колебаний"
    },
    "m3t": {
      "en": "Safety & Security",
      "ru": "Безопасность"
    },
    "m3d": {
      "en": "Built-in SSRF guards block internal network access. Prompt injection detection neutralizes adversarial inputs. Destructive command blocking prevents accidental data loss. Doom loop detection halts runaway agents.",
      "ru": "Встроенные SSRF-защиты блокируют доступ к внутренней сети. Детекция промпт-инъекций нейтрализует вредоносные вводы. Блокировка деструктивных команд предотвращает потерю данных. Детекция бесконечных циклов останавливает вышедшие из-под контроля агенты."
    },
    "m3tag": {
      "en": "SSRF · Injection · Destructive · Doom loop",
      "ru": "SSRF · Инъекции · Деструктивные · Бесконечные циклы"
    },
    "m4t": {
      "en": "Persistent State",
      "ru": "Постоянное состояние"
    },
    "m4d": {
      "en": "SQLite with WAL mode provides crash-safe persistence. All contacts, messages, and research artifacts survive restarts. TOCTOU-safe contact deduplication ensures no duplicates even under concurrent writes.",
      "ru": "SQLite в режиме WAL обеспечивает безопасное при сбоях хранение. Все контакты, сообщения и результаты исследований переживают перезапуск. TOCTOU-безопасная дедупликация исключает дубли даже при конкурентной записи."
    },
    "m4tag": {
      "en": "SQLite WAL · Crash recovery · TOCTOU-safe",
      "ru": "SQLite WAL · Восстановление после сбоев · TOCTOU"
    },
    "m5t": {
      "en": "Extensibility",
      "ru": "Расширяемость"
    },
    "m5d": {
      "en": "MCP (Model Context Protocol) lets you plug in external tools and data sources. Lifecycle hooks let you intercept agent actions. Custom search backends swap in your proprietary knowledge bases.",
      "ru": "MCP (Model Context Protocol) позволяет подключать внешние инструменты и источники данных. Хуки жизненного цикла дают перехватывать действия агента. Свои поисковые движки подставляют ваши базы знаний."
    },
    "m5tag": {
      "en": "MCP · Hooks · Custom backends",
      "ru": "MCP · Хуки · Свои движки"
    },
    "m6t": {
      "en": "Observability",
      "ru": "Наблюдаемость"
    },
    "m6d": {
      "en": "Prometheus-compatible metrics expose latency, token usage, and success rates. Structured JSON logging captures every agent action. SSE event streaming gives real-time visibility into running tasks.",
      "ru": "Метрики, совместимые с Prometheus, раскрывают задержки, расход токенов и успешность. Структурированное JSON-логирование фиксирует каждое действие агента. SSE-поток даёт видимость выполняемых задач в реальном времени."
    },
    "m6tag": {
      "en": "Prometheus · Structured logs · SSE",
      "ru": "Prometheus · Структурированные логи · SSE"
    },
    "m7t": {
      "en": "Isolated Worker Processes",
      "ru": "Изолированные рабочие процессы"
    },
    "m7d": {
      "en": "Every agent runs as its own OS process, not a thread. Workers talk over Unix sockets, are kill-on-drop safe, and a crash-resume path re-attaches to unfinished sub-tasks after a stall — so a failed run recovers instead of restarting from zero.",
      "ru": "Каждый агент работает как отдельный процесс ОС, а не поток. Воркеры общаются через Unix-сокеты, безопасно завершаются при утечке, а механизм восстановления после сбоя переподключает незавершённые подзадачи после стагнации — упавший прогон восстанавливается, а не перезапускается с нуля."
    },
    "m7tag": {
      "en": "OS processes · Unix IPC · crash resume",
      "ru": "Процессы ОС · Unix IPC · восстановление после сбоя"
    },
    "m8t": {
      "en": "Tool Batching",
      "ru": "Пакетное исполнение инструментов"
    },
    "m8d": {
      "en": "The executor automatically partitions tool calls into parallel-safe and sequential groups. File tools detect path overlaps to prevent write conflicts. CPU-heavy tools run on dedicated threads while I/O tools fan out across the async runtime.",
      "ru": "Исполнитель автоматически разделяет вызовы инструментов на параллельные и последовательные группы. Файловые инструменты обнаруживают пересечения путей для предотвращения конфликтов записи. CPU-интенсивные инструменты работают на выделенных потоках, а I/O-инструменты распараллеливаются через async runtime."
    },
    "m8tag": {
      "en": "Auto-partition · Path overlap · Async I/O",
      "ru": "Авто-разделение · Пересечения путей · Async I/O"
    },
    "m9t": {
      "en": "Fail-Closed Capability",
      "ru": "Fail-Closed: безопасный режим отказа"
    },
    "m9d": {
      "en": "Context window resolution tracks evidence quality: Confirmed (verified from API), Asserted (from config), Unknown. Budget allocation fails closed — if the model's true window cannot be proven, a conservative default is used instead of risking overflow.",
      "ru": "Разрешение контекстного окна отслеживает качество доказательств: Подтверждено (из API), Заявлено (из конфига), Неизвестно. Выделение бюджета работает в отказоустойчивом режиме — если истинное окно модели не может быть доказано, используется консервативное значение по умолчанию."
    },
    "m9tag": {
      "en": "Confirmed · Asserted · Unknown · Fail-closed",
      "ru": "Подтверждено · Заявлено · Неизвестно · Fail-closed"
    },
    "m10t": {
      "en": "Self-Improvement Backlog",
      "ru": "Бэклог самоулучшения"
    },
    "m10d": {
      "en": "Agents record durable improvement candidates in a Markdown ledger. Re-triggering the same issue bumps a recurrence count instead of writing a duplicate. An optional LLM pass performs semantic dedup so reformulated ideas fold into existing entries.",
      "ru": "Агенты записывают кандидатов на улучшение в устойчивый Markdown-журнал. Повторное срабатывание той же проблемы увеличивает счётчик повторений вместо создания дубликата. Опциональный LLM-проход выполняет семантическую дедупликацию — переформулированные идеи сворачиваются в существующие записи."
    },
    "m10tag": {
      "en": "Durable ledger · Recurrence count · Semantic dedup",
      "ru": "Устойчивый журнал · Счётчик повторений · Семантический дедуп"
    },
    "m11t": {
      "en": "Reflection & Pattern Register",
      "ru": "Рефлексия и реестр паттернов"
    },
    "m11d": {
      "en": "After every run, the coordinator reflects on what worked and what didn't. Patterns are recorded in a durable register and injected into future sessions. Lead-gen runs use count-based reflection to check quota progress and plan gap-filling rounds.",
      "ru": "После каждого прогона координатор рефлексирует: что сработало, а что нет. Паттерны записываются в устойчивый реестр и подаются в будущие сессии. Прогоны для генерации лидов используют рефлексию на основе счёта для проверки прогресса квоты и планирования доборных раундов."
    },
    "m11tag": {
      "en": "Post-run reflection · Gap-filling · Durable register",
      "ru": "Рефлексия после прогона · Добор пробелов · Устойчивый реестр"
    },
    "m12t": {
      "en": "Goal Mode",
      "ru": "Целевой режим"
    },
    "m12d": {
      "en": "An LLM judge evaluates partial results against the original goal, decides whether more data is needed, and launches additional rounds (replan_rounds, default 1). Agents do not stop until the goal is satisfied or the budget is exhausted.",
      "ru": "LLM-судья оценивает частичные результаты относительно исходной цели, решает, нужны ли дополнительные данные, и запускает дополнительные раунды (replan_rounds, по умолчанию 1). Агенты не останавливаются, пока цель не достигнута или бюджет не исчерпан."
    },
    "m12tag": {
      "en": "LLM judge · replan_rounds · Budget-aware",
      "ru": "LLM-судья · replan_rounds · С учётом бюджета"
    },
    "m13t": {
      "en": "Prompt Caching",
      "ru": "Кеширование промптов"
    },
    "m13d": {
      "en": "Three prompt tiers — stable (system + tools), context (session history), volatile (latest turn) — are assembled so that stable prefixes reuse cached KV blocks across turns, cutting TTFT and cost on long sessions.",
      "ru": "Три уровня промптов — стабильный (система + инструменты), контекст (история сессии), изменчивый (последний ход) — собираются так, чтобы стабильные префиксы переиспользовали кешированные KV-блоки между ходами, снижая TTFT и стоимость на длинных сессиях."
    },
    "m13tag": {
      "en": "Stable · Context · Volatile · KV reuse",
      "ru": "Стабильный · Контекст · Изменчивый · KV reuse"
    },
    "m14t": {
      "en": "Coordination Runtime",
      "ru": "Среда координации"
    },
    "m14d": {
      "en": "IrcBus, AgentRegistry and hub messaging connect peers. Operators can steer runs, park and revive agents, submit structured batches, hand off sessions, and manage in-process async jobs or daemons.",
      "ru": "IrcBus, AgentRegistry и обмен сообщениями hub связывают агентов. Операторы могут направлять прогоны, ставить агентов на паузу и возобновлять их, отправлять структурированные батчи, передавать сессии и управлять асинхронными задачами или демонами в процессе."
    },
    "m14tag": {
      "en": "Hub · Steering · Park/revive · Jobs · Daemons",
      "ru": "Hub · Управление · Пауза/возобновление · Задачи · Демоны"
    }
  },
  "apiPage": {
    "hero": {
      "badge": { "en": "API & Server", "ru": "API и сервер" },
      "title": { "en": "Operate workers headless.<br />Watch every run.", "ru": "Управляйте воркерами без интерфейса.<br />Наблюдайте каждый прогон." },
      "sub": { "en": "A self-hosted control plane for autonomous workers: start and steer sessions, inspect durable jobs and memory, apply governance, and integrate through REST, SSE and AG-UI-compatible event streams. Coworkers, schedules, notifications and optional computer controls are available when configured.", "ru": "Панель управления автономными воркерами в вашем контуре: запускайте и направляйте сессии, изучайте устойчивые задачи и память, применяйте политики и подключайтесь через REST, SSE и совместимые с AG-UI потоки событий. Коллеги, расписания, уведомления и опциональное управление компьютером доступны при настройке." }
    },
    "auth": {
      "badge": { "en": "Authentication", "ru": "Аутентификация" },
      "title": { "en": "API keys + rate limiting", "ru": "API-ключи и ограничение частоты" },
      "sub": { "en": "Set FATHOM_API_KEYS to require Bearer or X-Api-Key credentials for API requests. FATHOM_RATE_LIMIT enables sliding-window limits. Unset keys leave access open for development; configure authentication before exposing a runtime.", "ru": "Задайте FATHOM_API_KEYS, чтобы требовать Bearer или X-Api-Key для API-запросов. FATHOM_RATE_LIMIT включает ограничение в скользящем окне. Без ключей доступ открыт для разработки; перед публикацией рантайма настройте аутентификацию." }
    },
    "endpoints": {
      "badge": { "en": "Endpoints", "ru": "Эндпоинты" },
      "title": { "en": "A control surface for the worker lifecycle", "ru": "Панель управления жизненным циклом воркеров" },
      "groups": {
        "sessions": { "name": { "en": "Sessions", "ru": "Сессии" } },
        "agents": { "name": { "en": "Agents", "ru": "Агенты" } },
        "control": { "name": { "en": "Control plane", "ru": "Панель управления" } },
        "events": { "name": { "en": "Events", "ru": "События" } },
        "memory": { "name": { "en": "Memory", "ru": "Память" } },
        "jobs": { "name": { "en": "Jobs", "ru": "Задачи" } },
        "governance": { "name": { "en": "Governance & collaboration", "ru": "Управление и совместная работа" } },
        "security": { "name": { "en": "Credentials & audit", "ru": "Секреты и аудит" } },
        "computer": { "name": { "en": "Optional computer relay", "ru": "Опциональный компьютерный ретранслятор" } },
        "system": { "name": { "en": "System", "ru": "Система" } }
      }
    },
    "example": {
      "badge": { "en": "Example", "ru": "Пример" },
      "title": { "en": "Start a session, steer it mid-run", "ru": "Запустите сессию и направляйте её на ходу" },
      "sub": { "en": "Sessions start asynchronously. Follow progress on SSE, then steer or answer questions while workers are still running.", "ru": "Сессии запускаются асинхронно. Следите за прогрессом через SSE, затем направляйте воркеров или отвечайте на вопросы во время работы." },
      "docs": { "en": "Full API reference", "ru": "Полная справка API" }
    },
    "observability": {
      "badge": { "en": "Observability", "ru": "Наблюдаемость" },
      "title": { "en": "Metrics for the runtime you operate", "ru": "Метрики управляемого вами рантайма" },
      "sub": { "en": "Scrape /metrics and use the authenticated observability summary for bounded live counters and audit totals. Event streams expose worker progress without polling.", "ru": "Считывайте /metrics и используйте защищённую сводку наблюдаемости для ограниченных текущих счётчиков и итогов аудита. Потоки событий показывают прогресс воркеров без опроса." }
    },
    "thMetric": { "en": "Metric", "ru": "Метрика" },
    "thType": { "en": "Type", "ru": "Тип" },
    "thCount": { "en": "What it counts", "ru": "Что считает" },
    "ops": {
      "prom": { "name": { "en": "Prometheus", "ru": "Prometheus" }, "d": { "en": "Metrics expose request counts, latencies, and session and tool activity for dashboards.", "ru": "Метрики показывают количество запросов, задержки, а также активность сессий и инструментов для дашбордов." } },
      "sse": { "name": { "en": "SSE streaming", "ru": "Потоки SSE" }, "d": { "en": "Token deltas, tool calls, worker lifecycle events and findings arrive as server-sent events.", "ru": "Изменения токенов, вызовы инструментов, события жизненного цикла и находки поступают как события, отправленные сервером." } },
      "dashboard": { "name": { "en": "Web dashboard", "ru": "Веб-дашборд" }, "d": { "en": "The embedded dashboard shows sessions, worker trees, memory, jobs and the live event feed.", "ru": "Встроенный дашборд показывает сессии, деревья воркеров, память, задачи и ленту событий." } },
      "cors": { "name": { "en": "CORS", "ru": "CORS" }, "d": { "en": "Configure cross-origin access in the server settings and restrict origins in production.", "ru": "Настройте междоменный доступ в параметрах сервера и ограничьте источники в рабочей среде." } }
    }
  },
  "tuiPage": {
    "hero": {
      "badge": { "en": "Terminal UI", "ru": "Терминальный интерфейс" },
      "title": { "en": "Your terminal,<br />your worker control room.", "ru": "Ваш терминал,<br />ваш центр управления воркерами." },
      "sub": { "en": "An interactive ratatui interface with live events, session replay, durable memory and jobs, mid-run steering, questions and approvals — all without leaving the terminal.", "ru": "Интерактивный интерфейс на ratatui с событиями в реальном времени, реплеем сессий, долговечной памятью и задачами, управлением на ходу, вопросами и одобрениями — прямо в терминале." }
    },
    "features": {
      "badge": { "en": "Capabilities", "ru": "Возможности" }, "title": { "en": "One screen for the worker lifecycle", "ru": "Один экран для жизненного цикла воркера" },
      "live": { "name": { "en": "Live streaming", "ru": "Поток событий" }, "d": { "en": "Token deltas, tool calls, worker events and findings appear as they happen.", "ru": "Изменения токенов, вызовы инструментов, события воркеров и находки появляются по мере работы." } },
      "replay": { "name": { "en": "Session replay", "ru": "Реплей сессий" }, "d": { "en": "Replay a past session and inspect its worker tree, tool calls and findings.", "ru": "Повторно просматривайте сессию и изучайте дерево воркеров, вызовы инструментов и находки." } },
      "memory": { "name": { "en": "Memory panel", "ru": "Панель памяти" }, "d": { "en": "Inspect semantic memory snapshots, absorbed facts and entity graph updates.", "ru": "Изучайте снимки семантической памяти, сохранённые факты и обновления графа сущностей." } },
      "jobs": { "name": { "en": "Jobs panel", "ru": "Панель задач" }, "d": { "en": "Browse durable jobs, logs, cancellation and reruns from the terminal.", "ru": "Просматривайте устойчивые задачи, логи, отменяйте и перезапускайте их из терминала." } },
      "steering": { "name": { "en": "Mid-run steering", "ru": "Управление на ходу" }, "d": { "en": "Redirect a running session with additional instructions without restarting it.", "ru": "Направляйте работающую сессию дополнительными инструкциями без перезапуска." } },
      "control": { "name": { "en": "Questions & approvals", "ru": "Вопросы и одобрения" }, "d": { "en": "Answer worker questions and approve governed side effects inline; background work can continue as jobs.", "ru": "Отвечайте на вопросы воркеров и одобряйте управляемые побочные эффекты; фоновая работа может продолжаться как задача." } }
    },
    "flow": {
      "badge": { "en": "How it works", "ru": "Как это работает" }, "title": { "en": "Four modes, one binary", "ru": "Четыре режима, один бинарник" },
      "s1": { "t": { "en": "Launch", "ru": "Запуск" }, "d": { "en": "fathom tui opens the interactive worker dashboard.", "ru": "fathom tui открывает интерактивный дашборд воркеров." } },
      "s2": { "t": { "en": "Watch", "ru": "Наблюдение" }, "d": { "en": "Workers stream progress, tool calls and state changes live.", "ru": "Воркеры передают прогресс, вызовы инструментов и изменения состояния в реальном времени." } },
      "s3": { "t": { "en": "Steer", "ru": "Управление" }, "d": { "en": "Redirect work, answer questions and approve side effects when prompted.", "ru": "Направляйте работу, отвечайте на вопросы и одобряйте побочные эффекты по запросу." } },
      "s4": { "t": { "en": "Deliver", "ru": "Результат" }, "d": { "en": "Inspect results, durable jobs and memory from the same interface.", "ru": "Изучайте результаты, устойчивые задачи и память в том же интерфейсе." } }
    },
    "code": { "badge": { "en": "CLI flags", "ru": "Флаги CLI" }, "title": { "en": "One command, full control", "ru": "Одна команда — полный контроль" }, "sub": { "en": "The TUI uses the same runtime as the headless CLI, so configured tools, profiles and settings remain consistent.", "ru": "TUI использует тот же рантайм, что и CLI без интерфейса, поэтому настроенные инструменты, профили и параметры остаются согласованными." }, "docs": { "en": "CLI reference", "ru": "Справка CLI" } },
    "cta": { "title": { "en": "Try the TUI", "ru": "Попробуйте TUI" }, "sub": { "en": "Install Fathom from the installation guide, then launch the interactive terminal.", "ru": "Установите Fathom по руководству, затем запустите интерактивный терминал." }, "install": { "en": "Installation guide", "ru": "Руководство по установке" } }
  },
  "profilesPage": {
    "hero": { "badge": { "en": "Profiles & Personas", "ru": "Профили и персоны" }, "title": { "en": "One runtime,<br />many worker roles.", "ru": "Один рантайм,<br />много ролей воркеров." }, "sub": { "en": "Profiles tune a worker's model, depth, tool access and behavior for a class of tasks — in one TOML overlay.", "ru": "Профили настраивают модель, глубину, доступ к инструментам и поведение воркера для класса задач — в одном TOML-слое." } },
    "builtin": { "badge": { "en": "Built-in profiles", "ru": "Встроенные профили" }, "title": { "en": "Start with a focused role", "ru": "Начните с определённой роли" }, "sub": { "en": "Presets provide starting points; define your own when the mission needs different boundaries.", "ru": "Предустановки дают отправную точку; создайте собственный профиль, если задаче нужны другие границы." },
      "hunter": { "name": { "en": "hunter", "ru": "hunter" }, "tag": { "en": "Structured operations", "ru": "Структурированные операции" }, "d": { "en": "A focused profile for contact and record workflows with explicit tool boundaries and persistence.", "ru": "Профиль для работы с контактами и записями с явными границами инструментов и сохранением состояния." } },
      "analyst": { "name": { "en": "analyst", "ru": "analyst" }, "tag": { "en": "Analysis", "ru": "Анализ" }, "d": { "en": "A research and reasoning profile that favors cross-checking and avoids side effects.", "ru": "Профиль исследования и рассуждений, ориентированный на перепроверку и без побочных эффектов." } },
      "validator": { "name": { "en": "validator", "ru": "validator" }, "tag": { "en": "Verification", "ru": "Проверка" }, "d": { "en": "A focused profile for checking and enriching records from configured sources.", "ru": "Профиль для проверки и обогащения записей из настроенных источников." } }
    },
    "custom": { "badge": { "en": "Custom profiles", "ru": "Пользовательские профили" }, "title": { "en": "Your rules, your TOML", "ru": "Ваши правила, ваш TOML" }, "sub": { "en": "Create a profile under ~/.fathom/profiles/<name>.toml and override model, depth, budgets, retries and denied tools. User files take priority over built-ins.", "ru": "Создайте профиль в ~/.fathom/profiles/<name>.toml и переопределите модель, глубину, бюджеты, повторы и запрещённые инструменты. Пользовательские файлы имеют приоритет над встроенными." } },
    "cli": { "badge": { "en": "CLI usage", "ru": "Использование CLI" }, "title": { "en": "List, show, create, run", "ru": "Список, просмотр, создание, запуск" }, "list": { "en": "List available profiles", "ru": "Показать доступные профили" }, "show": { "en": "Show profile details", "ru": "Показать сведения профиля" }, "create": { "en": "Create from a template", "ru": "Создать из шаблона" }, "run": { "en": "Run a goal with a profile", "ru": "Запустить цель с профилем" } },
    "cta": { "title": { "en": "Shape a worker for your mission", "ru": "Настройте воркера под задачу" }, "sub": { "en": "Read the personalization guide for profiles, per-role models, denied tools and behavioral tuning.", "ru": "Изучите руководство по профилям, моделям ролей, запрещённым инструментам и настройке поведения." }, "docs": { "en": "Personalization docs", "ru": "Документация по персонализации" } }
  },
  "docsNav":  {
    "start": { "en": "Archived Quickstart", "ru": "Архивный быстрый старт" },
    "quickstart": { "en": "Quickstart", "ru": "Быстрый старт" },
    "installation": { "en": "Archived Install", "ru": "Архив установки" },
    "outreach": { "en": "Outreach", "ru": "Аутрич" },
    "outreachGuide": { "en": "Outreach & Leads", "ru": "Аутрич и лиды" },
    "personalization": { "en": "Personalization", "ru": "Персонализация" },
    "recipes": { "en": "Recipes", "ru": "Рецепты" },
    "memory": { "en": "Memory", "ru": "Память" },
    "memorySystem": { "en": "Memory System", "ru": "Система памяти" },
    "config": { "en": "Configuration", "ru": "Конфигурация" },
    "configRef": { "en": "Config Reference", "ru": "Справка по конфигу" },
    "envVars": { "en": "Environment Variables", "ru": "Переменные окружения" },
    "tools": { "en": "Tools", "ru": "Инструменты" },
    "allTools": { "en": "All Tools", "ru": "Все инструменты" },
    "searchBackends": { "en": "Search Backends", "ru": "Поисковые источники" },
    "osint": { "en": "OSINT Pipeline", "ru": "OSINT-конвейер" },
    "architecture": { "en": "Architecture", "ru": "Архитектура" },
    "archOverview": { "en": "Overview", "ru": "Обзор" },
    "archLifecycle": { "en": "Agent Lifecycle", "ru": "Жизненный цикл агента" },
    "archMultiProcess": { "en": "Multi-Process", "ru": "Мультипроцессность" },
    "archTaskTree": { "en": "Task Tree", "ru": "Дерево задач" },
    "archImprovement": { "en": "Improvement Backlog", "ru": "Бэклог улучшений" },
    "archReceipts": { "en": "Verification Receipts", "ru": "Чеки верификации" },
    "api": { "en": "API Reference", "ru": "Справочник API" },
    "httpApi": { "en": "HTTP API", "ru": "HTTP API" },
    "sse": { "en": "SSE Events", "ru": "SSE-события" },
    "cli": { "en": "CLI Reference", "ru": "Справочник CLI" },
    "profilesPersonas": { "en": "Profiles & Personas", "ru": "Профили и персоны" },
    "memoryConfig": { "en": "Memory Config", "ru": "Конфиг памяти" },
    "hooksConfig": { "en": "Hooks", "ru": "Хуки" },
    "archHooks": { "en": "Lifecycle Hooks", "ru": "Хуки жизненного цикла" },
    "archSafety": { "en": "Safety & Security", "ru": "Безопасность" },
    "security": { "en": "Security & Privacy", "ru": "Безопасность и приватность" },
    "securityOverview": { "en": "Security Overview", "ru": "Обзор безопасности" },
    "integrations": { "en": "Integrations", "ru": "Интеграции" },
    "allIntegrations": { "en": "All Integrations", "ru": "Все интеграции" },
    "protocolGui": { "en": "RPC, GUI & IDE", "ru": "RPC, GUI и IDE" },
    "bot": { "en": "Fathom Bot", "ru": "Fathom Bot" },
    "crumbHome": { "en": "Home", "ru": "Главная" },
    "crumbDocs": { "en": "Documentation", "ru": "Документация" },
    "prev": { "en": "Previous", "ru": "Назад" },
    "next": { "en": "Next", "ru": "Далее" },
    "filterPh": { "en": "Filter pages…", "ru": "Фильтр страниц…" },
    "noMatches": { "en": "No matches", "ru": "Ничего не найдено" },
    "getStarted": { "en": "Read archive →", "ru": "Читать архив →" },
    "skipLink": { "en": "Skip to content", "ru": "К содержимому" },
    "getAccess": { "en": "Archived install", "ru": "Архив установки" },
    "location": { "en": "Based in Tashkent, Uzbekistan", "ru": "Ташкент, Узбекистан" },
    "toc": { "en": "On this page", "ru": "На этой странице" }
  },
  "arch_perf": {
    "built_on": { "en": "Built on", "ru": "Построен на" },
    "stack_title": { "en": "Battle-tested <em class=\"it\">Rust</em> stack", "ru": "Боевой <em class=\"it\">Rust</em>-стек" },
    "stack_note": { "en": "Rust workspace · edition 2021 · release builds with LTO + strip · Elastic License 2.0", "ru": "Rust workspace · edition 2021 · релизные сборки с LTO + strip · Elastic License 2.0" },
    "l_tools": {
      "en": "built-ins + browser tools",
      "ru": "встроенных + браузерных инструментов"
    },
    "l_search": {
      "en": "search backends",
      "ru": "поисковых источников"
    },
    "l_context": {
      "en": "context window",
      "ru": "контекстное окно"
    },
    "l_agents": {
      "en": "parallel agents",
      "ru": "параллельных агентов"
    },
    "cta_title": {
      "en": "Ready to go deeper?",
      "ru": "Готовы к более глубокому изучению?"
    },
    "cta_subtitle": {
      "en": "Explore the full technical documentation — architecture decisions, API reference, and deployment guides.",
      "ru": "Изучите полную техническую документацию — архитектурные решения, API-справку и руководства по развёртыванию."
    },
    "bench": {
      "en": "See benchmarks",
      "ru": "Смотреть бенчмарки"
    }
  },
  "landing": {
      "badge": {
        "en": "ARCHIVE · O [Oxygen] Agent, formerly Fathom",
        "ru": "ARCHIVE · O [Oxygen] Agent, ранее Fathom"
      },
      "title": {
        "en": "One worker.<br /><em class=\"it\">Every</em> job done.",
        "ru": "Один сотрудник.<br /><em class=\"it\">Любая</em> задача решена."
      },
      "subtitle": {
        "en": "ARCHIVE: Fathom, now O [Oxygen] Agent, is frozen and no longer current. This page is a historical reference for the self-hosted runtime that ran outreach, research, code, computer use, and scheduled operations.",
        "ru": "ARCHIVE: Fathom, теперь O [Oxygen] Agent, заморожен и больше не актуален. Эта страница — историческая справка о self-hosted рантайме для аутрича, исследований, кода, управления компьютером и операций по расписанию."
      },
      "cta1": {
        "en": "Read archived docs",
        "ru": "Читать архивную документацию"
      },
      "cta2": {
        "en": "See what it can do",
        "ru": "Смотреть возможности"
      },
      "ctaBot": {
        "en": "View archived Bot →",
        "ru": "Смотреть архивный Bot →"
      },
      "hero_mono": {
        "en": "Rust · one binary · memory · governance · schedules",
        "ru": "Rust · один бинарник · память · безопасность · расписания"
      },
      "hero_gh": {
        "en": "Archived repository",
        "ru": "Архивный репозиторий"
      },
      "term": {
        "tag_plan": {
          "en": "Planning",
          "ru": "Планирование"
        },
        "tag_run": {
          "en": "Researching",
          "ru": "Исследование"
        },
        "tag_ok": {
          "en": "Complete",
          "ru": "Готово"
        },
        "tag_save": {
          "en": "Saving",
          "ru": "Сохранение"
        },
        "plan": {
          "en": "Decomposing into 4 sub-tasks…",
          "ru": "Разбивка задачи на 4 шага…"
        },
        "spawn": {
          "en": "Spawning 4 parallel agents",
          "ru": "Запуск 4 параллельных агентов"
        },
        "a1": {
          "en": "Researching the market and sources",
          "ru": "Изучает рынок и источники"
        },
        "a2": {
          "en": "Verifying emails through 5 gates",
          "ru": "Проверяет email через 5 ступеней"
        },
        "a3": {
          "en": "Drafting personalized sequences",
          "ru": "Готовит персональные письма"
        },
        "a4": {
          "en": "Saving findings to shared memory",
          "ru": "Сохраняет находки в общую память"
        },
        "done": {
          "en": "50 contacts ready, checks passed",
          "ru": "50 контактов готовы, проверки пройдены"
        },
        "save": {
          "en": "Updating memory + notifying the team",
          "ru": "Обновляет память и уведомляет команду"
        }
      },
      "marquee_label": {
        "en": "Workers connect to your stack",
        "ru": "Воркеры подключаются к вашему стеку"
      },
      "uc_label": {
        "en": "What your worker does",
        "ru": "Что умеет ваш воркер"
      },
      "uc_title": {
        "en": "Delegate the <em class=\"it\">whole pipeline</em>",
        "ru": "Поручите задачу <em class=\"it\">от начала до конца</em>"
      },
      "uc_sub": {
        "en": "One goal in — finished work out. The same worker runs outreach, research, code and operations, switching roles as the task demands.",
        "ru": "Одна цель на входе — готовый результат на выходе. Один и тот же воркер ведёт аутрич, исследования, пишет код и управляет процессами, гибко переключая роли."
      },
      "uc": {
        "outreach": {
          "t": {
            "en": "Outreach & lead generation",
            "ru": "Аутрич и лидогенерация"
          },
          "d": {
            "en": "Find prospects across the web, verify every email through a five-gate pipeline, draft personalized sequences, and sync approved contacts to your CRM.",
            "ru": "Находит потенциальных клиентов в сети, проверяет каждый email через цепочку из пяти шлюзов, готовит персональные цепочки писем и синхронизирует подтверждённые контакты с CRM."
          },
          "c1": {
            "en": "find prospects",
            "ru": "поиск лидов"
          },
          "c2": {
            "en": "verify emails",
            "ru": "верификация email"
          },
          "c3": {
            "en": "draft sequences",
            "ru": "персональные цепочки"
          },
          "c4": {
            "en": "sync CRM",
            "ru": "синхронизация с CRM"
          }
        },
        "research": {
          "t": {
            "en": "Deep research",
            "ru": "Глубокие исследования"
          },
          "d": {
            "en": "Seven search backends fused into one query, then fetch, parse, cross-reference and synthesize findings into a sourced brief.",
            "ru": "Семь поисковых бэкендов в едином запросе: извлечение, парсинг, перекрестная сверка источников и синтез ключевых выводов в отчёт со ссылками."
          },
          "c1": {
            "en": "7 search backends",
            "ru": "7 поисковых систем"
          },
          "c2": {
            "en": "cross-check sources",
            "ru": "перекрёстная сверка"
          },
          "c3": {
            "en": "synthesized brief",
            "ru": "структурированный отчёт"
          }
        },
        "code": {
          "t": {
            "en": "Code & computer use",
            "ru": "Код и работа за компьютером"
          },
          "d": {
            "en": "Write and run code, inspect repositories, drive a browser and operate an optional connected computer — inside explicit tool boundaries.",
            "ru": "Пишет и запускает код, изучает репозитории, управляет браузером и опциональным подключённым компьютером — в строгих границах инструментов."
          },
          "c1": {
            "en": "write & run code",
            "ru": "пишет и запускает код"
          },
          "c2": {
            "en": "browser flows",
            "ru": "сценарии в браузере"
          },
          "c3": {
            "en": "desktop actions",
            "ru": "действия за компьютером"
          }
        },
        "ops": {
          "t": {
            "en": "Scheduled operations",
            "ru": "Операции по расписанию"
          },
          "d": {
            "en": "Durable background jobs survive restarts, repeat on a schedule, and resume interrupted work exactly where it stopped.",
            "ru": "Фоновые задачи переживают перезапуски, повторяются по расписанию и возобновляют прерванную работу ровно с того места, где остановились."
          },
          "c1": {
            "en": "durable jobs",
            "ru": "устойчивые задачи"
          },
          "c2": {
            "en": "repeat runs",
            "ru": "повторные запуски"
          },
          "c3": {
            "en": "auto-resume",
            "ru": "автовозобновление"
          }
        },
        "memory": {
          "t": {
            "en": "Memory that persists",
            "ru": "Память, которая остаётся"
          },
          "d": {
            "en": "Hybrid vector + BM25 search and an entity graph keep every finding across sessions — scanned for secrets before it lands.",
            "ru": "Гибридный поиск (векторы + BM25) и граф сущностей сохраняют все находки между сессиями — с проверкой на секреты перед записью."
          },
          "c1": {
            "en": "vector + BM25",
            "ru": "векторы + BM25"
          },
          "c2": {
            "en": "entity graph",
            "ru": "граф сущностей"
          },
          "c3": {
            "en": "cross-session",
            "ru": "между сессиями"
          }
        },
        "bot": {
          "t": {
            "en": "Fathom Bot: team chat app",
            "ru": "Fathom Bot: мессенджер для команды агентов"
          },
          "d": {
            "en": "Every bot in the sidebar is a real agent — Claude, Codex, or Grok. Chat like contacts, grant cloud computers, approve actions inline.",
            "ru": "Каждый бот в сайдбаре — настоящий агент (Claude, Codex, Grok). Общайтесь как с контактами, давайте облачные компьютеры, одобряйте действия прямо в чате."
          },
          "c1": {
            "en": "chat UI",
            "ru": "чат-интерфейс"
          },
          "c2": {
            "en": "cloud computer",
            "ru": "облачный компьютер"
          },
          "c3": {
            "en": "approval cards",
            "ru": "карточки одобрения"
          },
          "c4": {
            "en": "multi-bot team",
            "ru": "мульти-бот команда"
          }
        },
        "report": {
          "t": {
            "en": "Reports & notifications",
            "ru": "Отчёты и уведомления"
          },
          "d": {
            "en": "Every finished run lands where your team already looks — webhook, email or Telegram. One failing channel never blocks the rest.",
            "ru": "Каждый завершённый запуск приходит туда, где команда уже смотрит, — webhook, email или Telegram. Отказ одного канала не блокирует остальные."
          },
          "c1": {
            "en": "Webhook",
            "ru": "Webhook"
          },
          "c2": {
            "en": "Email SMTP",
            "ru": "Email SMTP"
          },
          "c3": {
            "en": "Telegram",
            "ru": "Telegram"
          }
        }
      },
      "agents_label": {
        "en": "Agent types",
        "ru": "Типы агентов"
      },
      "agents_title": {
        "en": "A crew of <em class=\"it\">specialists</em>",
        "ru": "Команда <em class=\"it\">специалистов</em>"
      },
      "agents_sub": {
        "en": "Each sub-agent has a focused role and its own behavior. Coordinators decompose, fan out, reflect, and synthesize.",
        "ru": "У каждого агента своя специализация. Координатор разбивает задачу на шаги, запускает параллельные процессы и формирует готовый результат."
      },
      "agent": {
        "researcher": { "name": { "en": "Researcher", "ru": "Исследователь" }, "status": { "en": "breathing · scanning sources", "ru": "дыхание · сканирование источников" } },
        "extracting": { "name": { "en": "Extractor", "ru": "Экстрактор" }, "status": { "en": "pulse · pulling fields", "ru": "пульс · извлечение полей" } },
        "structuring": { "name": { "en": "Structurer", "ru": "Структуризатор" }, "status": { "en": "firing · building schema", "ru": "выстрел · построение схемы" } },
        "searching": { "name": { "en": "Searcher", "ru": "Поисковик" }, "status": { "en": "globe · 7 backends", "ru": "глобус · 7 бэкендов" } },
        "cleaning": { "name": { "en": "Cleaner", "ru": "Чистильщик" }, "status": { "en": "sweep · dedup pass", "ru": "зачистка · дедупликация" } },
        "memoring": { "name": { "en": "Memory Keeper", "ru": "Хранитель памяти" }, "status": { "en": "trail · absorbing facts", "ru": "след · поглощение фактов" } },
        "outreach": { "name": { "en": "Outreach", "ru": "Аутрич" }, "status": { "en": "in flight · composing", "ru": "в полёте · составление" } },
        "coordinator": { "name": { "en": "Coordinator", "ru": "Координатор" }, "status": { "en": "fanning out · synthesizing", "ru": "разветвление · синтез" } },
        "coder": { "name": { "en": "Coder", "ru": "Кодер" }, "status": { "en": "editing · sandboxed", "ru": "редактирование · в песочнице" } },
        "operator": { "name": { "en": "Operator", "ru": "Оператор" }, "status": { "en": "scheduling · dispatching", "ru": "планирование · отправка" } },
        "browser": { "name": { "en": "Browser", "ru": "Браузер" }, "status": { "en": "navigating · clicking", "ru": "навигация · клики" } },
        "reviewer": { "name": { "en": "Reviewer", "ru": "Ревьюер" }, "status": { "en": "auditing · gating", "ru": "аудит · контрольные точки" } }
      },
      "how_label": {
        "en": "How it works",
        "ru": "Как это работает"
      },
      "how_title": {
        "en": "From goal to <em class=\"it\">governed</em> execution",
        "ru": "От цели до <em class=\"it\">контролируемого</em> результата"
      },
      "step": {
        "1": {
          "t": {
            "en": "Goal",
            "ru": "Цель"
          },
          "d": {
            "en": "Describe an outcome in plain language. The coordinator turns it into durable sub-tasks.",
            "ru": "Опишите результат обычным языком. Координатор превратит его в подзадачи."
          }
        },
        "2": {
          "t": {
            "en": "Plan and act",
            "ru": "План и действие"
          },
          "d": {
            "en": "Workers delegate, use configured tools, and coordinate research, code, computer, or operations work.",
            "ru": "Воркеры делегируют, используют настроенные инструменты и координируют ресёрч, код, компьютер или операции."
          }
        },
        "3": {
          "t": {
            "en": "Remember and review",
            "ru": "Память и проверка"
          },
          "d": {
            "en": "Findings persist in memory; policies and approval gates make side effects reviewable.",
            "ru": "Находки остаются в памяти; политики и шлюзы одобрения делают действия проверяемыми."
          }
        },
        "4": {
          "t": {
            "en": "Deliver",
            "ru": "Результат"
          },
          "d": {
            "en": "Return a report, code change, approved update, or notification through the interface you choose.",
            "ru": "Отчёт, изменение кода, одобренное обновление или уведомление — через удобный вам интерфейс."
          }
        }
      },
      "bench_label": {
        "en": "Performance",
        "ru": "Производительность"
      },
      "bench_title": {
        "en": "Built for speed.<br /><em class=\"it\">Measured</em>, not claimed.",
        "ru": "Создан быстрым.<br /><em class=\"it\">Измерено</em>, а не обещано."
      },
      "bench_sub": {
        "en": "Real benchmarks from the release build — parallel tool execution spreads CPU across cores and ships verified results with minimal dispatch overhead.",
        "ru": "Реальные бенчмарки релизной сборки — параллельное выполнение инструментов загружает все ядра и выдаёт проверенные результаты с минимальными накладными расходами."
      },
      "bench_cta": {
        "en": "See all benchmarks →",
        "ru": "Все бенчмарки →"
      },
      "overview_label": {
        "en": "The full toolbox",
        "ru": "Полный набор инструментов"
      },
      "overview_title": {
        "en": "One engine, <em class=\"it\">every</em> capability",
        "ru": "Один движок — <em class=\"it\">все</em> возможности"
      },
      "capc": {
        "1": {
          "t": {
            "en": "Code + optional computer tools",
            "ru": "Код и опциональные компьютерные инструменты"
          },
          "d": {
            "en": "Web, files, shell, code, browser, vision, Git, and verification; computer tools appear when the optional service is configured.",
            "ru": "Веб, файлы, shell, код, браузер, зрение, Git и верификация; компьютерные инструменты появляются при настроенном сервисе."
          }
        },
        "2": {
          "t": {
            "en": "Durable semantic memory",
            "ru": "Постоянная семантическая память"
          },
          "d": {
            "en": "Vector + BM25 hybrid search, entity graph, and worker findings that persist across sessions.",
            "ru": "Гибридный поиск (векторы + BM25), граф сущностей и находки воркеров, живущие между сессиями."
          }
        },
        "3": {
          "t": {
            "en": "Persistent workers and jobs",
            "ru": "Постоянные воркеры и задачи"
          },
          "d": {
            "en": "Durable background jobs can continue across restarts and scheduled runs.",
            "ru": "Фоновые задачи переживают перезапуски и запускаются по расписанию."
          }
        },
        "4": {
          "t": {
            "en": "Governance and approvals",
            "ru": "Безопасность и контроль"
          },
          "d": {
            "en": "Approval gates, policy hooks, protected surfaces, and secret scanning keep side effects reviewable.",
            "ru": "Шлюзы подтверждения, хуки политик доступа, защита системных файлов и поиск секретов гарантируют полный контроль над побочными эффектами."
          }
        },
        "5": {
          "t": {
            "en": "MCP integrations",
            "ru": "MCP-интеграции"
          },
          "d": {
            "en": "Connect external tools over stdio or HTTP, and expose Fathom tools through mcp-serve.",
            "ru": "Подключайте внешние инструменты по stdio или HTTP и открывайте инструменты Fathom через mcp-serve."
          }
        },
        "6": {
          "t": {
            "en": "HTTP, SSE, AG-UI, and TUI",
            "ru": "HTTP, SSE, AG-UI и TUI"
          },
          "d": {
            "en": "Serve workers through HTTP/SSE and AG-UI compatibility, or operate them from the terminal.",
            "ru": "Воркеры доступны через HTTP/SSE и AG-UI или управляются из терминала."
          }
        },
        "7": {
          "t": {
            "en": "Profiles and roles",
            "ru": "Профили и роли"
          },
          "d": {
            "en": "Use built-in personas or define your own TOML worker profile.",
            "ru": "Используйте встроенные персоны или опишите собственный TOML-профиль воркера."
          }
        },
        "8": {
          "t": {
            "en": "Scheduled operations",
            "ru": "Операции по расписанию"
          },
          "d": {
            "en": "Run repeatable work on a schedule and notify operators when configured.",
            "ru": "Повторяемая работа по расписанию с уведомлениями операторов при настройке."
          }
        },
        "9": {
          "t": {
            "en": "Replay and observability",
            "ru": "Replay и наблюдаемость"
          },
          "d": {
            "en": "Inspect sessions, replay events, and export Prometheus-compatible metrics.",
            "ru": "Инспектируйте сессии, воспроизводите события и выгружайте Prometheus-метрики."
          }
        },
        "10": {
          "t": {
            "en": "Operator notifications",
            "ru": "Уведомления операторов"
          },
          "d": {
            "en": "Webhook, email, and Telegram fan-out alerts when configured and triggered.",
            "ru": "Webhook, email и Telegram-рассылка алертов при настройке и срабатывании триггеров."
          }
        }
      },
      "tools_cta": {
        "en": "Browse all Rust tools",
        "ru": "Все инструменты"
      },
      "arch_cta": {
        "en": "Architecture",
        "ru": "Архитектура"
      },
      "mem_cta": {
        "en": "Memory & Graph",
        "ru": "Память и граф"
      },
      "safety_label": {
        "en": "Safety & Reliability",
        "ru": "Безопасность и надёжность"
      },
      "safety_title": {
        "en": "Guardrails that <em class=\"it\">never sleep</em>",
        "ru": "Ограничители, которые <em class=\"it\">никогда не спят</em>"
      },
      "safety_sub": {
        "en": "Every agent action passes through multiple safety layers — from doom-loop detection to secret scanning to human approval gates.",
        "ru": "Каждое действие агента проходит несколько уровней защиты — от детектора зацикливаний до сканирования секретов и одобрения человеком."
      },
      "safety": {
        "doom": {
          "t": {
            "en": "Doom Loop Detection",
            "ru": "Детектор зацикливания"
          },
          "d": {
            "en": "Stuck agents repeating the same tool call are detected and stopped automatically — no runaway costs.",
            "ru": "Застрявшие агенты, повторяющие один и тот же вызов, обнаруживаются и останавливаются автоматически — без runaway-расходов."
          }
        },
        "approval": {
          "t": {
            "en": "Approval Gates",
            "ru": "Шлюзы одобрения"
          },
          "d": {
            "en": "Side-effect tools like save_contacts and git_push wait for explicit human approval before executing.",
            "ru": "Инструменты с побочными эффектами, такие как save_contacts и git_push, выполняются только после явного одобрения человека."
          }
        },
        "secrets": {
          "t": {
            "en": "Secret Scanning",
            "ru": "Сканирование секретов"
          },
          "d": {
            "en": "API keys, passwords and tokens are blocked before they can enter the long-term memory store.",
            "ru": "API-ключи, пароли и токены блокируются до попадания в долгосрочную память."
          }
        },
        "injection": {
          "t": {
            "en": "Injection Defense",
            "ru": "Защита от инъекций"
          },
          "d": {
            "en": "Prompt injection attempts in web-fetched content are detected and neutralized before they reach the model.",
            "ru": "Попытки prompt-инъекций в веб-контенте обнаруживаются и нейтрализуются до передачи модели."
          }
        },
        "resume": {
          "t": {
            "en": "Session Resume",
            "ru": "Возобновление сессий"
          },
          "d": {
            "en": "Crashed or interrupted sessions are detected and reconstructed — unfinished sub-tasks continue from where they stopped.",
            "ru": "Прерванные сессии обнаруживаются и восстанавливаются — незаконченные подзадачи продолжаются с места остановки."
          }
        },
        "protected": {
          "t": {
            "en": "Protected Surfaces",
            "ru": "Защищённые поверхности"
          },
          "d": {
            "en": "Safety configs, memory databases and own source code are guarded from self-modifying agent actions.",
            "ru": "Настройки безопасности, базы памяти и собственный исходный код защищены от саморедактирования агента."
          }
        }
      },
      "pipe_label": {
        "en": "One live run",
        "ru": "Один живой запуск"
      },
      "pipe_title": {
        "en": "Watch one run, <em class=\"it\">end to end</em>",
        "ru": "Запуск от начала <em class=\"it\">до конца</em>"
      },
      "pipe_sub": {
      "en": "The same honest path every time: goal → plan → tools → verification → approval → memory → delivery. Every stage is visible, every number is real.",
      "ru": "Каждый раз один и тот же честный путь: цель → план → инструменты → верификация → одобрение → память → доставка. Каждый этап виден, каждая цифра настоящая."
    },
      "run": {
        "s1": { "en": "Goal", "ru": "Цель" },
        "s2": { "en": "Plan", "ru": "План" },
        "s3": { "en": "Gather", "ru": "Сбор" },
        "s4": { "en": "Verify", "ru": "Проверка" },
        "s5": { "en": "Approve", "ru": "Одобрение" },
        "s6": { "en": "Remember", "ru": "Память" },
        "s7": { "en": "Deliver", "ru": "Доставка" },
        "unit": {
          "goal": { "en": "goal", "ru": "цель" },
          "tasks": { "en": "tasks", "ru": "задачи" },
          "urls": { "en": "urls", "ru": "источники" },
          "ok": { "en": "ok", "ru": "проверено" },
          "gate": { "en": "gate", "ru": "шлюз" },
          "facts": { "en": "facts", "ru": "факты" },
          "channels": { "en": "channels", "ru": "канала" }
        },
        "logTitle": { "en": "fathom · session log", "ru": "fathom · журнал сессии" },
        "statusRunning": { "en": "running", "ru": "выполняется" },
        "statusDone": { "en": "complete", "ru": "завершено" },
        "log1": { "en": "goal accepted — decomposed into 4 subtasks", "ru": "цель принята — разбита на 4 подзадачи" },
        "log2": { "en": "fan-out: 4 researchers spawned (budget 32k tokens each)", "ru": "fan-out: запущено 4 агента-исследователя (бюджет по 32k токенов)" },
        "log3": { "en": "48 sources fetched · injection scan clean", "ru": "загружено 48 источников · проверка на инъекции пройдена" },
        "log4": { "en": "31 findings verified · confidence ≥ 0.8", "ru": "верифицирована 31 находка · достоверность ≥ 0,8" },
        "log5": { "en": "approval gate: save_contacts approved by operator", "ru": "шлюз контроля: действие save_contacts одобрено оператором" },
        "log6": { "en": "31 facts absorbed into memory (scope: agent)", "ru": "31 факт сохранён в долгосрочную память (область: agent)" },
        "log7": { "en": "delivered via email + CRM · session closed", "ru": "доставлено через email + CRM · сессия закрыта" }
      },
      "form": {
        "email_ph": { "en": "work@company.com", "ru": "work@company.com" },
        "email_aria": { "en": "Work Email", "ru": "Рабочая почта" },
        "name_ph": { "en": "Your name or @telegram", "ru": "Ваше имя или @telegram" },
        "name_aria": { "en": "Your Name or Telegram", "ru": "Ваше имя или Telegram" },
        "scenario_aria": { "en": "Primary Scenario", "ru": "Основной сценарий" },
        "opt_outreach": { "en": "B2B Outbound SDR", "ru": "B2B Outbound SDR (лидогенерация)" },
        "opt_research": { "en": "Deep Market Intelligence", "ru": "Глубокий анализ рынка и OSINT" },
        "opt_code": { "en": "Code & Computer Work", "ru": "Код и автоматизация за компьютером" },
        "opt_ops": { "en": "Scheduled Operations", "ru": "Фоновые процессы по расписанию" },
        "opt_other": { "en": "Enterprise Custom Pod", "ru": "Индивидуальный Enterprise-контур" },
        "submit": { "en": "Archived — no new access requests", "ru": "Архив — новые запросы доступа не принимаются" },
        "sending": { "en": "Sending request...", "ru": "Отправка заявки..." },
        "success": { "en": "This archived project is not accepting new access requests.", "ru": "Этот архивный проект не принимает новые запросы доступа." },
        "error": { "en": "ARCHIVE: new access requests are not accepted.", "ru": "ARCHIVE: новые запросы доступа не принимаются." }
      },
      "archive_panel_kicker": {
        "en": "ARCHIVED PROJECT",
        "ru": "АРХИВНЫЙ ПРОЕКТ"
      },
      "archive_panel_title": {
        "en": "No new deployments or access requests are being accepted.",
        "ru": "Новые развёртывания и запросы доступа не принимаются."
      },
      "archive_panel_body": {
        "en": "The archived source remains available for reading, auditing, and historical migration reference. Any operational use is unsupported and at your own risk.",
        "ru": "Архивный исходный код доступен для чтения, аудита и исторической миграционной справки. Любое операционное использование не поддерживается и выполняется на ваш риск."
      },
      "cta_title": {
        "en": "This project is <em class=\"it\">archived</em>",
        "ru": "Проект <em class=\"it\">архивирован</em>"
      },
      "cta_sub": {
        "en": "Fathom is frozen and renamed to O [Oxygen] Agent. The site, repository, documentation, deck, and demos remain available only as a historical reference.",
        "ru": "Fathom заморожен и переименован в O [Oxygen] Agent. Сайт, репозиторий, документация, дека и демо сохранены только как историческая справка."
      },
      "cta_gh": {
        "en": "Browse the archived repository",
        "ru": "Открыть архивный репозиторий"
      },
      "cta_mail": {
        "en": "Archive policy →",
        "ru": "Политика архива →"
      },
      "cta_mono": {
        "en": "archived snapshot · historical documentation · no new access requests",
        "ru": "архивный снимок · историческая документация · новые запросы доступа не принимаются"
      },
    "hero_run_url": {
      "en": "fathom run",
      "ru": "fathom run"
    },
    "hero_run_cmd": {
      "en": "fathom run \"Find 50 fintech CTOs, verify emails, draft outreach\"",
      "ru": "fathom run \"Найти 50 CTO финтеха, проверить email, подготовить письма\""
    },
      "faq_label": {
        "en": "FAQ",
        "ru": "FAQ"
      },
      "faq_title": {
        "en": "Frequently asked questions",
        "ru": "Частые вопросы"
      },
      "faq": {
        "q1": {
          "en": "How is Fathom different from a ChatGPT plugin?",
          "ru": "Чем Fathom отличается от плагина ChatGPT?"
        },
        "a1": {
          "en": "Fathom is a universal autonomous worker runtime in Rust: it plans goals, coordinates sub-agents, uses code and computer tools, remembers context, and keeps side effects behind governance gates — not a single-session chat context window.",
          "ru": "Fathom — автономная платформа цифровых сотрудников на Rust: она планирует цели, управляет специализированными агентами, использует инструменты для кода и компьютера, сохраняет память между сессиями и защищает важные действия политиками безопасности — в отличие от обычных чат-ботов с ограниченным окном диалога."
        },
        "q2": {
          "en": "Which search engines are supported?",
          "ru": "Какие поисковики поддерживаются?"
        },
        "a2": {
          "en": "Seven backends — Linkup, Exa, Tavily, Serper, Brave, Parallel.ai and DuckDuckGo — fused with hybrid and smart modes and RRF ranking, so one query spans the whole web, not just the first page.",
          "ru": "Семь бэкендов — Linkup, Exa, Tavily, Serper, Brave, Parallel.ai и DuckDuckGo — с гибридным и smart-режимами и RRF-ранжированием: один запрос охватывает весь веб, а не первую страницу."
        },
        "q3": {
          "en": "Is my data stored on your servers?",
          "ru": "Мои данные хранятся на ваших серверах?"
        },
        "a3": {
          "en": "Historically, Fathom ran on provisioned servers with isolated sessions, contacts, and memory. The project is archived now; no new managed deployment or support is offered.",
          "ru": "Исторически Fathom работал на выделенных серверах с изолированными сессиями, контактами и памятью. Сейчас проект архивирован; новое управляемое развёртывание и поддержка не предлагаются."
        },
        "q4": {
          "en": "Which interfaces can operators use?",
          "ru": "Какие интерфейсы доступны операторам?"
        },
        "a4": {
          "en": "Use the CLI and TUI, or expose a configured runtime through HTTP/SSE, AG-UI compatibility, and MCP. The available surface depends on how you deploy and configure Fathom.",
          "ru": "CLI и TUI, либо настроенный рантайм через HTTP/SSE, AG-UI-совместимость и MCP. Доступные поверхности зависят от деплоя и конфигурации."
        }
      },
    "ocean_label": {
      "en": "Deep work",
      "ru": "Глубокая работа"
    },
    "ocean_title": {
      "en": "Built to go <em class=\"it\">deep</em>",
      "ru": "Создан работать <em class=\"it\">глубоко</em>"
    },
    "ocean_sub": {
      "en": "A fathom is a nautical measure of depth. Ours is measured in gates and backends: seven search engines deep, five verification gates deep, every session replayable to the bottom.",
      "ru": "Fathom — морская сажень, традиционная мера глубины. В Fathom глубина измеряется качеством: поиск через 7 независимых систем, 5 ступеней проверки данных и полная запись сессий, воспроизводимых от начала до конца."
    },
    "ocean_mono": {
      "en": "1 fathom = 1.829 m · depth of work",
      "ru": "1 fathom = 1,829 м · глубина работы"
    },
    "whitepaper": {
      "badge": { "en": "Strategic Systems Whitepaper", "ru": "Стратегический технический документ" },
      "title": { "en": "42-Page Systems Architecture & Workforce Blueprint", "ru": "42-страничная архитектура системы и план внедрения" },
      "desc": { "en": "Explore the definitive architectural and economic breakdown of autonomous AI employees: ~0.75 ms tool dispatch, 94 µs memory assimilation, 15.4 MB RAM footprint, and unlimited neural compute economics.", "ru": "Подробный архитектурный и экономический разбор автономных ИИ-сотрудников: ~0,75 мс вызов инструментов, 94 мкс запись в память, 15,4 МБ потребление RAM и безлимитные вычислительные ресурсы." },
      "download": { "en": "⬇ Download Whitepaper (PDF, 7.6 MB)", "ru": "⬇ Скачать документ (PDF, 7,6 МБ)" },
      "deck": { "en": "View 42-Slide Deck", "ru": "Смотреть презентацию (42 слайда)" }
    },
    "metrics": {
      "cpu": { "en": "CPU-bound parallel speedup", "ru": "Параллельное ускорение (CPU)" },
      "html": { "en": "rows/s HTML parsing", "ru": "парсинг HTML: 531 тыс. строк/с" },
      "feed": { "en": "items/s feed parsing", "ru": "парсинг RSS: 1,1 млн записей/с" },
      "mem": { "en": "hybrid memory search", "ru": "гибридный поиск в памяти: ~2 мс" }
    },
    "showcase": {
      "workspaceLabel": { "en": "Autonomous Workspace", "ru": "Автономный командный центр" },
      "workspaceTitle": { "en": "Live GPUI Workspace in Action", "ru": "Рабочее пространство в действии" },
      "workspaceDesc": { "en": "Complete multi-agent execution workspace: sub-agent swarm dispatch, live ARIA DOM browser control, and real-time CRM pipeline sync.", "ru": "Командный центр мультиагентного исполнения: координация роя воркеров, прямое управление браузером и синхронизация с CRM в реальном времени." },
      "caption": { "en": "Fig 1.0 — Fathom Command Center: Swarm coordinator breaking objectives into parallel worker tasks, inspecting live Playwright browser viewport, and executing verified CRM writes.", "ru": "Рис. 1.0 — Командный центр Fathom: координатор роя распределяет задачи между параллельными воркерами, контролирует окно браузера и вносит проверенные данные в CRM." }
    },
    "runDemo": {
      "s1": { "en": "Goal", "ru": "Цель" },
      "s2": { "en": "Plan", "ru": "План" },
      "s3": { "en": "Research", "ru": "Ресёрч" },
      "s4": { "en": "Verify", "ru": "Верификация" },
      "s5": { "en": "Approve", "ru": "Одобрение" },
      "s6": { "en": "Memory", "ru": "Память" },
      "s7": { "en": "Deliver", "ru": "Доставка" },
      "log1": { "en": "goal registered → \"Find 50 fintech CTOs in the EU\"", "ru": "цель принята → «Найти 50 CTO финтеха в ЕС»" },
      "log2": { "en": "plan: 4 sub-tasks · token budget 240k", "ru": "план: 4 подзадачи · бюджет 240k токенов" },
      "log3": { "en": "research: 7 backends → 48 urls → 120 pages parsed", "ru": "ресёрч: 7 бэкендов → 48 url → 120 страниц разобрано" },
      "log4": { "en": "verify: 38 emails → 31 passed five gates", "ru": "верификация: 38 email → 31 прошёл пять шлюзов" },
      "log5": { "en": "save_contacts paused → operator approved ✓", "ru": "save_contacts на паузе → оператор одобрил ✓" },
      "log6": { "en": "memory: 31 facts absorbed · entity graph +9", "ru": "память: 31 факт усвоен · граф сущностей +9" },
      "log7": { "en": "delivered: report + CRM sync · webhook · telegram", "ru": "доставлено: отчёт + синк CRM · webhook · telegram" }
    }
    },
  "code": {
    "hero": {
      "badge": { "en": "Source & runtime map", "ru": "Карта исходников и рантайма" },
      "title": { "en": "Source & runtime, <em class=\"it\">mapped.</em>", "ru": "Исходники и рантайм — <em class=\"it\">на карте.</em>" },
      "sub": { "en": "A current map of the Fathom binary, its 13 workspace crates, and the tools available at runtime.", "ru": "Актуальная карта бинарника Fathom, его 13 крейтов воркспейса и инструментов, доступных в рантайме." }
    },
    "stats": {
      "crates": { "en": "Workspace crates", "ru": "Крейтов воркспейса" },
      "tools": { "en": "Built-ins + conditional browser tools", "ru": "Встроенные + условные браузерные инструменты" },
      "binary": { "en": "Binary", "ru": "Бинарник" }
    },
    "download": {
      "text": { "en": "Fathom is distributed as a single binary rather than a stale archive download. Browse the source repository and build the workspace with Cargo.", "ru": "Fathom распространяется как один бинарник, а не как устаревший архив для скачивания. Смотрите исходный репозиторий и собирайте воркспейс через Cargo." },
      "btn": { "en": "View Fathom on GitHub", "ru": "Fathom на GitHub" }
    },
    "features": {
      "title": { "en": "Current coordination and runtime", "ru": "Текущая координация и рантайм" },
      "items": {
        "discovery": { "en": "IrcBus and AgentRegistry for peer discovery and hub messaging", "ru": "IrcBus и AgentRegistry для обнаружения пиров и обмена сообщениями через hub" },
        "lifecycle": { "en": "Steering plus park/revive lifecycle controls", "ru": "Стиринг и управление жизненным циклом park/revive" },
        "batch": { "en": "Batch spawn with output_schema, isolated workers and handoff", "ru": "Пакетный спавн с output_schema, изолированными воркерами и передачей задач" },
        "jobs": { "en": "In-process async jobs and daemon management", "ru": "Внутрипроцессные асинхронные задачи и управление демонами" }
      }
    },
    "workspace": {
      "title": { "en": "Workspace crates", "ru": "Крейты воркспейса" },
      "name": { "en": "Fathom Rust workspace", "ru": "Rust-воркспейс Fathom" },
      "crates": {
        "core": { "desc": { "en": "Shared agent types, coordination, steering and in-process async jobs", "ru": "Общие типы агентов, координация, стиринг и внутрипроцессные асинхронные задачи" } },
        "llm": { "desc": { "en": "Streaming LLM provider abstraction", "ru": "Абстракция стримингового провайдера LLM" } },
        "agent": { "desc": { "en": "Hierarchical agents, batch spawn, output schemas and handoff", "ru": "Иерархические агенты, пакетный спавн, схемы вывода и передача задач" } },
        "tools": { "desc": { "en": "63 always-registered tools, plus up to 5 CDP browser tools and up to 6 computer tools when configured (up to 75)", "ru": "63 постоянно зарегистрированных инструмента, плюс до 5 браузерных инструментов CDP и до 6 инструментов computer use при настройке (до 75)" } },
        "mcp": { "desc": { "en": "MCP client and server integration", "ru": "Интеграция MCP-клиента и сервера" } },
        "persistence": { "desc": { "en": "SQLite/PostgreSQL sessions, contacts and durable jobs", "ru": "Сессии, контакты и устойчивые задачи в SQLite/PostgreSQL" } },
        "memory": { "desc": { "en": "Semantic memory with vector search, BM25 and entity graph", "ru": "Семантическая память с векторным поиском, BM25 и графом сущностей" } },
        "server": { "desc": { "en": "HTTP API, SSE events, steering, jobs and daemon management", "ru": "HTTP API, SSE-события, стиринг, задачи и управление демонами" } },
        "tui": { "desc": { "en": "Terminal interface for live sessions, agents and approvals", "ru": "Терминальный интерфейс для живых сессий, агентов и одобрений" } },
        "lsp": { "desc": { "en": "Language Server Protocol tool integration", "ru": "Интеграция инструментов через Language Server Protocol" } },
        "governance": { "desc": { "en": "Policy, capability and coordination governance", "ru": "Управление политиками, возможностями и координацией" } },
        "supervisor": { "desc": { "en": "Supervisor and lifecycle runtime services", "ru": "Супервизор и сервисы жизненного цикла рантайма" } }
      }
    },
    "techStack": {
      "title": { "en": "Tech Stack", "ru": "Технологический стек" },
      "rows": {
        "lang": { "cat": { "en": "Language", "ru": "Язык" }, "items": { "en": "Rust 2021 edition", "ru": "Rust 2021 edition" } },
        "runtime": { "cat": { "en": "Async Runtime", "ru": "Асинхронный рантайм" }, "items": { "en": "tokio (full)", "ru": "tokio (full)" } },
        "cli": { "cat": { "en": "CLI", "ru": "CLI" }, "items": { "en": "clap (derive) — the fathom binary", "ru": "clap (derive) — бинарник fathom" } },
        "serialization": { "cat": { "en": "Serialization", "ru": "Сериализация" }, "items": { "en": "serde, serde_json, toml", "ru": "serde, serde_json, toml" } },
        "http": { "cat": { "en": "HTTP", "ru": "HTTP" }, "items": { "en": "reqwest, axum, SSE", "ru": "reqwest, axum, SSE" } },
        "database": { "cat": { "en": "Database", "ru": "База данных" }, "items": { "en": "rusqlite (SQLite), tokio-postgres + deadpool (PostgreSQL)", "ru": "rusqlite (SQLite), tokio-postgres + deadpool (PostgreSQL)" } },
        "tui": { "cat": { "en": "TUI", "ru": "TUI" }, "items": { "en": "ratatui + crossterm", "ru": "ratatui + crossterm" } },
        "lsp": { "cat": { "en": "LSP", "ru": "LSP" }, "items": { "en": "Language Server Protocol integration", "ru": "Интеграция Language Server Protocol" } },
        "mcp": { "cat": { "en": "MCP", "ru": "MCP" }, "items": { "en": "Model Context Protocol (client + server)", "ru": "Model Context Protocol (клиент + сервер)" } }
            }
    }
  },
  "navDesc": {
    "autoEmployees": { "en": "Autonomous digital employees", "ru": "Автономные цифровые сотрудники" },
    "researchCodeOps": { "en": "Research, code, computer, ops", "ru": "Ресёрч, код, компьютер, операции" },
    "osintBrowserMemory": { "en": "OSINT, browser, memory & shell", "ru": "OSINT, браузер, память и shell" },
    "ratatuiReplay": { "en": "Ratatui agent tree & replay", "ru": "Дерево агентов Ratatui и replay" },
    "sdrScoutMaintainer": { "en": "SDR, scout, maintainer personas", "ru": "Персоны SDR, скаута, Maintainer" },
    "chatAppBots": { "en": "A chat app where every contact is an agent", "ru": "Чат-приложение, где каждый контакт — агент" },
    "solutionsHub": { "en": "Solutions Hub", "ru": "Центр решений" },
    "allEnterprisePlaybooks": { "en": "All enterprise use-case playbooks", "ru": "Все playbook для бизнеса" },
    "b2bOutboundSdr": { "en": "B2B Outbound SDR", "ru": "B2B исходящий SDR" },
    "verifiedLeadGen": { "en": "Verified lead gen & CRM pipeline", "ru": "Верифицированная лидогенерация и CRM" },
    "technicalRecruiting": { "en": "Technical Recruiting", "ru": "Технический рекрутинг" },
    "githubAstMining": { "en": "GitHub AST mining & candidate dossiers", "ru": "GitHub AST-анализ и досье кандидатов" },
    "marketIntelligence": { "en": "Market Intelligence", "ru": "Маркетинговая разведка" },
    "competitorPricing": { "en": "24/7 competitor pricing & DOM tracking", "ru": "Мониторинг цен конкурентов 24/7" },
    "agencyFleets": { "en": "Agency Fleets", "ru": "Флот агентств" },
    "multiTenant": { "en": "Multi-tenant client pods with 92% margin", "ru": "Мультитенантные клиентские поды с маржой 92%" },
    "backOfficeFinance": { "en": "Back-Office & Finance", "ru": "Бэкоффис и финансы" },
    "invoiceReconciliation": { "en": "3-way invoice reconciliation in QuickBooks", "ru": "Трёхсторонняя сверка счетов в QuickBooks" },
    "thirteenWorkspaceCrates": { "en": "13 Workspace Crates", "ru": "13 крейтов воркспейса" },
    "rustTools": { "en": "75 Rust Tools", "ru": "75 инструментов Rust" },
    "tokioJoinset": { "en": "Tokio JoinSet swarm coordination", "ru": "Координация роя через Tokio JoinSet" },
    "memoryEntityGraph": { "en": "Memory & Entity Graph", "ru": "Память и граф сущностей" },
    "sqliteFts5": { "en": "SQLite FTS5 hybrid vector memory", "ru": "Гибридная векторная память SQLite FTS5" },
    "securityVault": { "en": "Security & Vault", "ru": "Безопасность и хранилище" },
    "aes256": { "en": "AES-256-GCM hardware key isolation", "ru": "Изоляция ключей AES-256-GCM" },
    "microbenchmarks": { "en": "Microbenchmarks", "ru": "Микробенчмарки" },
    "empiricalLatency": { "en": "Empirical latency & memory tests", "ru": "Эмпирические тесты задержки и памяти" },
    "rustVsLangchain": { "en": "Rust vs LangChain / CrewAI comparison", "ru": "Сравнение Rust с LangChain / CrewAI" },
    "liveDemo": { "en": "Live Demo", "ru": "Живое демо" },
    "liveDemoDesc": { "en": "Pick a worker & watch it plan and act", "ru": "Выберите воркера и смотрите, как он работает" },
    "showreel": { "en": "Video Showreel", "ru": "Видео-шоурил" },
    "showreelDesc": { "en": "3-minute screen recording tour", "ru": "Трёхминутный обзор экрана" }
  },
  "pricingCalc": {
    "sectionTitle": { "en": "Interactive Financial Modeling", "ru": "Интерактивный финансовый расчёт" },
    "sectionSub": { "en": "Workforce ROI & TCO Calculator", "ru": "Калькулятор ROI и TCO" },
    "sectionDesc": { "en": "Historical calculator: compare the archived autonomous-worker cost model against traditional headcount and fragmented SaaS subscriptions.", "ru": "Исторический калькулятор: сравните архивную стоимость автономных воркеров с традиционным штатом и разрозненными SaaS-подписками." },
    "headcountLabel": { "en": "Routine Headcount (SDRs, Researchers, Admins):", "ru": "Штат для рутинных задач (SDR, исследователи, админы):" },
    "salaryLabel": { "en": "Avg Monthly Salary per Employee ($):", "ru": "Средняя зарплата на сотрудника ($):" },
    "saasLabel": { "en": "Monthly SaaS Spend (ZoomInfo, Apollo, DBs, Scraping):", "ru": "Месячные расходы на SaaS (ZoomInfo, Apollo, БД, скрапинг):" },
    "savingsLabel": { "en": "Estimated Annual Net Savings", "ru": "Ожидаемая годовая экономия" },
    "tradLabel": { "en": "Traditional Annual Cost", "ru": "Традиционная годовая стоимость" },
    "fathomLabel": { "en": "Historical Fathom Fleet Cost", "ru": "Историческая стоимость флота Fathom" },
    "paybackLabel": { "en": "Estimated ROI Payback", "ru": "Окупаемость ROI" },
    "capacityLabel": { "en": "Capacity Increase", "ru": "Рост производительности" },
    "fasterLabel": { "en": "8.5× Faster", "ru": "8.5× быстрее" },
    "basisLabel": { "en": "Based on 91% process automation & SaaS consolidation", "ru": "На основе 91% автоматизации и консолидации SaaS" },
    "person": { "en": "person", "ru": "чел." },
    "people": { "en": "people", "ru": "чел." },
    "perMo": { "en": "/ mo", "ru": " / мес" },
    "perYr": { "en": "/ yr", "ru": " / год" },
    "days": { "en": "Days", "ru": "дн." },
    "readWhitepaper": { "en": "Read Whitepaper", "ru": "Читать документ" }
  },

  "lang_aria": {
    "en": "Change language",
    "ru": "Сменить язык"
  }
};
