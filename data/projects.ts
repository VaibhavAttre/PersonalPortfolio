import { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    title: "tiny-os",
    slug: "tiny-os",
    shortDescription: "RV64 operating system with traps, Sv39 paging, preemption, and a disk-backed copy-on-write filesystem.",
    longDescription:
      "tiny-os is a RISC-V operating system project built in C and run under QEMU. Based on the public repo, resume, and LinkedIn write-up, it includes Sv39 page tables, trap and syscall handling, timer-interrupt preemption, round-robin scheduling, a working shell, and a disk-backed copy-on-write filesystem with reflinks and snapshot plumbing.",
    techStack: ["C", "RISC-V", "QEMU", "Python", "VirtIO"],
    tags: ["operating-systems", "filesystem", "qemu", "risc-v"],
    category: "systems",
    date: "2025 - Present",
    status: "active",
    githubUrl: "https://github.com/VaibhavAttre/tiny-os",
    linkedinUrl: "https://www.linkedin.com/posts/vaibhav-attre-89005024a_operatingsystems-systemsprogramming-filesystems-activity-7423848572120399872-xs9_",
    featuredImage: {
      src: "/images/tinyos.svg",
      alt: "tiny-os workstation view",
      caption: "Kernel state, filesystem activity, and shell-facing diagnostics.",
    },
    galleryImages: [
      {
        src: "/images/osimg1.jpg",
        alt: "tiny-os shell + filesystem view",
        caption: "A workstation-style view of shell interaction, kernel logs, and filesystem state.",
      },
      {
        src: "/images/osimg2.jpg",
        alt: "tiny-os original state",
        caption: "Trace-like visualization for preemption and scheduler work.",
      },
    ],
    highlights: [
      "Built Sv39 paging, trap/syscall entry and return, timer interrupts, and round-robin scheduling.",
      "Implemented a disk-backed copy-on-write filesystem with refcounted extents, reflink clone, and snapshot plumbing.",
      "Added a real interactive shell with filesystem commands and userland execution from /bin.",
    ],
    metrics: [
      { label: "user tests", value: "45+" },
      { label: "stress loops", value: "100+" },
      { label: "repo stars", value: "4" },
    ],
    architectureNotes: [
      "The storage stack includes a VirtIO block driver, buffer cache, mkfs tool, inode and directory traversal paths, and CoW-aware write handling.",
      "User-mode support includes separate address spaces, trampoline and trapframe handling, zombies, and scheduler tracing hooks.",
      "The shell makes kernel features testable from userland instead of relying only on debug prints.",
    ],
    problem:
      "The project is a deliberate attempt to understand kernels by building the hard parts directly: bootstrapping, paging, traps, scheduling, filesystems, and the userland surface needed to exercise them meaningfully.",
    implementation: [
      "Booted and tested the OS under QEMU on RV64 with C plus small amounts of assembly and Python tooling.",
      "Implemented paging, process structures, context switching, sleep/wakeup, and timer-based preemption.",
      "Built out a functional shell and disk-backed filesystem with path resolution, directories, read/write, unlink, rename, clone, and snapshot-oriented primitives.",
    ],
    challenges: [
      "Growing the storage stack forced work across multiple layers at once: block driver, cache, metadata layout, directory traversal, and CoW bookkeeping.",
      "User/kernel transitions and process lifecycle handling had to be correct enough to support repeated interactive testing.",
      "The project is actively expanding toward telemetry collection and networking, so interfaces need to stay debuggable as complexity grows.",
    ],
    outcomes: [
      "The OS now boots into an interactive shell and supports realistic filesystem workflows instead of one-off kernel demos.",
      "You have a platform you can use for future telemetry, regression testing, and networking experiments.",
    ],
    links: [
      { label: "GitHub", url: "https://github.com/VaibhavAttre/tiny-os" },
      {
        label: "LinkedIn update",
        url: "https://www.linkedin.com/posts/vaibhav-attre-89005024a_operatingsystems-systemsprogramming-filesystems-activity-7423848572120399872-xs9_",
      },
    ],
  },
{
  title: "SentinelQ",
  slug: "sentinelq",

  shortDescription:
    "Hybrid edge-cloud surveillance system with multi-camera ingestion, adaptive local vs cloud inference, operator-facing web tooling, and LLM-assisted threat summaries.",

  longDescription:
    "SentinelQ is a hybrid edge-cloud home surveillance platform built at IrvineHacks on Qualcomm Arduino UNO Q hardware. The system ingests multiple live camera streams, performs on-device detection and incident handling, and selectively routes more complex cases to the cloud for deeper analysis. Beyond the core inference path, the project includes a full-stack product surface with a Next.js frontend, FastAPI backend, PostgreSQL via Supabase, an on-device HTTP debug endpoint for live feed and runtime metrics, and an LLM-powered control assistant for text-command threat summaries. The overall design emphasizes practical deployment constraints such as bandwidth, latency, connectivity, and debuggability rather than assuming unlimited cloud access.",

  techStack: [
    "Python",
    "C++",
    "Next.js",
    "FastAPI",
    "PostgreSQL",
    "Supabase",
    "OpenCV",
    "FFmpeg",
    "LLM APIs",
    "YOLO",
    "Branchy ResNets",
  ],

  tags: [
    "edge-ai",
    "computer-vision",
    "embedded-systems",
    "ml-systems",
    "full-stack",
    "surveillance"
  ],

  category: "ml-systems",
  date: "March 2026",
  status: "active",

  githubUrl: "https://github.com/VaibhavAttre",
  linkedinUrl: "https://www.linkedin.com/in/vaibhav-attre-89005024a/",

  featuredImage: {
    src: "/images/sentinelqimg2.png",
    alt: "SentinelQ edge-cloud surveillance pipeline",
    caption:
      "Multi-camera ingestion, on-device event handling, adaptive escalation, cloud analysis, and operator-facing monitoring.",
  },

  galleryImages: [
    {
      src: "/images/sentinelqimg.jpeg",
      alt: "SentinelQ Camera Functionality",
      caption:
        "A live camera feed with on-device bounding boxes, incident packaging, and debug metrics exposed via an HTTP endpoint for real-time observability.",
    },{
      src: "/images/sentinelqimg3.png",
      alt: "Website dashboard view",
      caption:
        "The SentinelQ web dashboard surfaces incident summaries, video playback, and system status, while the LLM assistant provides text-command interaction for reviewing threats and system behavior.",
    },
  ],

  highlights: [
    "Built a low-cost surveillance platform on Qualcomm Arduino UNO Q handling 4+ simultaneous camera streams.",
    "Designed adaptive inference logic that keeps fast paths local and routes harder cases to the cloud for deeper analysis.",
    "Shipped a full-stack system with a Next.js frontend, FastAPI backend, PostgreSQL via Supabase, and an LLM assistant for text-command threat summaries.",
    "Added an on-device HTTP debug endpoint exposing live feed and metrics to support SSH-first development and real-time observability.",
  ],

  metrics: [
    { label: "camera streams", value: "4+" },
    { label: "local accuracy", value: "84%" },
    { label: "cloud accuracy", value: "90%" },
  ],

  architectureNotes: [
    "The edge layer continuously ingests multiple live camera feeds, performs lightweight local processing, and packages incidents with associated metadata for downstream handling.",
    "The inference path is adaptive: the system can respond locally under edge constraints or escalate to cloud analysis when connectivity, confidence, image quality, or latency policy makes deeper processing worthwhile.",
    "The product includes both embedded observability and a web-facing control surface, connecting device-side capture and filtering to backend persistence, operator review, and language-based summaries.",
  ],

  problem:
    "Conventional surveillance systems often force an all-local or all-cloud tradeoff. SentinelQ explores a more practical middle ground: responsive on-device handling for speed and bandwidth efficiency, paired with selective cloud escalation for higher-quality analysis and a usable end-to-end operator experience.",

  implementation: [
    "Built an edge pipeline that ingests multiple camera streams, performs event detection, maintains rolling context around incidents, and materializes finalized outputs as structured video-plus-metadata artifacts.",
    "Implemented adaptive local-versus-cloud routing so the system can preserve responsiveness on-device while still escalating complex or lower-confidence cases for deeper remote analysis.",
    "Developed the product surface as a full-stack application using Next.js for the frontend, FastAPI for backend services, and PostgreSQL via Supabase for persistence and incident tracking.",
    "Exposed an on-device HTTP debug interface with live feed and metrics, enabling direct inspection of runtime behavior when standard board tooling was limiting development velocity.",
    "Integrated an LLM-powered control assistant that produces text-command threat summaries and improves the operator workflow around reviewing incidents and system outputs.",
  ],

  challenges: [
    "Balancing latency, bandwidth, connectivity, image quality, and detection quality required explicit routing policy rather than a single fixed inference path.",
    "Handling multiple simultaneous camera streams on constrained hardware pushed the design toward lightweight local processing and careful incident packaging.",
    "The project needed to remain observable across both device-side execution and backend services, which made debugging and system introspection a core part of the implementation.",
    "Tooling limitations on the hardware platform required building alternative development and debugging workflows directly into the system.",
  ],

  outcomes: [
    "Delivered a working end-to-end edge-cloud ML system rather than an isolated embedded model demo.",
    "Demonstrated strong overlap between embedded systems, ML inference, backend architecture, and operator-facing product development.",
    "Created a foundation that can be extended with richer escalation policies, stronger local models, better cloud analytics, and a more polished production dashboard.",
  ],

  links: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7435050920851333120/?originTrackingId=o2DSZHh8SyS7dQYhz8EYtQ%3D%3D",
    },
  ],
},
  {
  title: "Telemetry Platform",
  slug: "telemetry-platform",
  shortDescription:
    "AWS-backed QEMU experiment runner with artifact pipelines, statistical regression analysis, and LLM-assisted triage for OS workloads.",
  longDescription:
    "Telemetry Platform is an experiment and observability system for TinyOS and other low-level workloads. Instead of treating kernel testing as one-off local runs, it turns each QEMU execution into a structured experiment with versioned artifacts, metadata, and comparable metrics. The platform dispatches workloads through cloud-backed runners, stores outputs such as kernel logs and metrics, applies statistical analysis to detect regressions and variation across runs, and uses LLM-assisted summarization and triage to help interpret failures, anomalies, and performance shifts.",
  techStack: [
    "Python",
    "QEMU",
    "Docker",
    "AWS",
    "GitHub Actions",
    "LLMs",
    "Statistical Analysis"
  ],
  tags: [
    "telemetry",
    "qemu",
    "cloud",
    "regression-testing",
    "llm",
    "systems-analysis"
  ],
  category: "infrastructure",
  date: "2026 - Present",
  status: "active",
  githubUrl: "https://github.com/VaibhavAttre",
  linkedinUrl: "https://www.linkedin.com/in/vaibhav-attre-89005024a/",
  featuredImage: {
    src: "/images/telemetry1.png",
    alt: "Telemetry platform dashboard for workload artifacts and regression analysis",
    caption:
      "Experiment artifacts, statistical comparisons, and AI-assisted failure analysis across QEMU runs.",
  },
  galleryImages: [
    {
      src: "/images/telemetry2.png",
      alt: "Telemetry platform S3 bucket view",
      caption:
        "Structured run outputs with metrics, regression diffs, and summaries.",
    },
    {
      src: "/images/telemetry3.png",
      alt: "Telemetry platform GitHub Actions view",
      caption:
        "CI integration with smoke tests and regression workloads running alongside code changes.",
    },
  ],
  highlights: [
    "Processed 200+ experiment runs across 10+ OS workloads.",
    "Stored structured artifacts including kernel logs, run metadata, metrics, and regression comparison outputs.",
    "Connected local workload automation to AWS SQS, EC2, S3, DynamoDB, and CI-based execution flows.",
    "Added LLM-assisted summarization to interpret logs, flag anomalies, and explain likely regression causes.",
    "Used statistical analysis across repeated runs to separate real regressions from noise and runtime variance.",
  ],
  metrics: [
    { label: "runs", value: "200+" },
    { label: "workloads", value: "10+" },
    { label: "artifact types", value: "4+" },
  ],
  architectureNotes: [
    "The platform uses queued jobs, cloud workers, containerized QEMU execution, and durable artifact storage for repeatable systems experiments.",
    "Metadata indexed in DynamoDB makes each run queryable by workload, build, commit, and experiment configuration.",
    "Statistical aggregation across repeated runs helps identify latency shifts, instability, and performance regressions with more confidence.",
    "LLM-based analysis layers on top of raw logs and metrics to summarize failures, compare runs, and assist with debugging.",
    "GitHub Actions integrates smoke tests and regression-oriented workloads directly into the development loop.",
  ],
  problem:
    "OS experimentation is often ad hoc: local runs are hard to reproduce, logs are hard to compare, and noisy performance data makes regressions difficult to trust. This project turns systems testing into a structured telemetry and analysis pipeline.",
  implementation: [
    "Automated workload execution under QEMU and exported logs, metadata, and metrics into structured artifacts for each run.",
    "Built a queued cloud runner backed by AWS services so experiments could be dispatched, executed, and collected consistently.",
    "Added statistical analysis over repeated runs to measure variance, compare distributions, and detect meaningful regressions.",
    "Integrated LLM-based log and artifact analysis to summarize outcomes, surface likely root causes, and assist with triage.",
    "Connected the platform to CI so regression-oriented workloads run alongside code changes rather than as manual checks.",
  ],
  challenges: [
    "Experiment outputs must stay structured enough for comparison, not just storage.",
    "Performance data is noisy, so the platform has to distinguish genuine regressions from ordinary variance.",
    "Cloud orchestration, artifact indexing, and traceability are just as important as the QEMU runner itself.",
    "LLM-assisted analysis has to be useful for debugging without replacing the raw evidence engineers need to inspect.",
    "The workload set needs to be representative enough to catch meaningful issues without turning into unmaintainable noise.",
  ],
  outcomes: [
    "Built a bridge between low-level OS experimentation and production-style telemetry discipline.",
    "The platform makes regression detection, artifact review, and failure triage far more systematic.",
    "Statistical analysis improves confidence in performance conclusions across repeated runs.",
    "LLM-assisted summaries make logs and experiment outputs faster to interpret during debugging and iteration.",
  ],
  links: [
    { label: "GitHub", url: "https://github.com/VaibhavAttre/tiny-os" }
  ],
},


{
  title: "TurboFan RUL Prediction",
  slug: "turbofan-rul-prediction",

  shortDescription:
    "Remaining useful life prediction for turbofan engines using sliding-window features, GRU sequence modeling, random forests, and regularized linear baselines on NASA N-CMAPSS data.",

  longDescription:
    "TurboFan RUL Prediction is a machine learning project focused on predictive maintenance for aircraft engines using NASA N-CMAPSS multivariate time-series data. The project studies how sensor trajectories, operating conditions, and recent degradation history can be used to estimate remaining useful life (RUL) before failure. Rather than relying on a single model family, the system compares three approaches: a regularized linear baseline, a random forest regressor, and a GRU-based sequence model tuned with Optuna. The pipeline includes HDF5 data loading, exploratory analysis, engine-level train/validation/test splitting, feature selection, sliding-window sequence construction, and evaluation with RMSE, MAE, and NASA’s asymmetric scoring metric. The final results showed the GRU as the strongest model, highlighting the value of temporal modeling for degradation prediction.",

  techStack: [
    "Python",
    "PyTorch",
    "scikit-learn",
    "Optuna",
    "pandas",
    "NumPy",
    "Matplotlib",
    "h5py",
  ],

  tags: [
    "machine-learning",
    "time-series",
    "predictive-maintenance",
    "deep-learning",
    "gru",
    "regression",
  ],

  category: "ml-systems",
  date: "2026",
  status: "active",

  githubUrl: "https://github.com/VaibhavAttre",
  linkedinUrl: "https://www.linkedin.com/in/vaibhav-attre-89005024a/",

  featuredImage: {
    src: "/images/turbofan4.png",
    alt: "Turbofan RUL prediction workflow",
    caption:
      "NASA engine sensor streams, sliding-window feature construction, and comparative RUL modeling across baseline, random forest, and GRU approaches.",
  },

  galleryImages: [
    {
      src: "/images/turbofan2.jpg",
      alt: "Turbofan exploratory analysis plots",
      caption:
        "Exploratory analysis of RUL distributions, engine cycle lengths, and sensor degradation trajectories across engine units.",
    },
    { 
      src: "/images/turbofan1.png",
      alt: "Research paper style essay",
      caption:
        "Model comparison across linear, random forest, baseline GRU, and Optuna-tuned GRU using RMSE, MAE, and NASA scoring.",
    },
  ],

  highlights: [
    "Built an end-to-end RUL prediction pipeline on NASA N-CMAPSS turbofan engine data using regression and sequence models.",
    "Engineered sliding-window features and sequence inputs to capture short-term degradation history instead of only per-cycle snapshots.",
    "Compared regularized linear regression, random forest, baseline GRU, and Optuna-tuned GRU under a common evaluation pipeline.",
    "Achieved best test performance with the tuned GRU, reaching 5.19 RMSE and 3.92 MAE on held-out engines.",
  ],

  metrics: [
    { label: "best test RMSE", value: "5.19" },
    { label: "best test MAE", value: "3.92" },
    { label: "models compared", value: "4" },
  ],

  architectureNotes: [
    "The data pipeline loads multivariate HDF5 engine telemetry, merges operating-condition and sensor channels, and constructs engine-specific trajectories for modeling.",
    "Feature engineering combines domain-relevant variables, correlation analysis, random-forest-based importance ranking, standardization, and sliding-window construction over engine history.",
    "The modeling stack spans interpretable baselines and temporal deep learning, allowing direct comparison between static engineered-feature regressors and sequence-aware recurrent models.",
    "Evaluation uses held-out engines rather than random row-level splits so the reported metrics better reflect generalization to unseen engine trajectories.",
  ],

  problem:
    "Predicting remaining useful life from aircraft engine telemetry is challenging because the relationship between sensor measurements and failure is noisy, nonlinear, and history-dependent. This project explores how much model choice and temporal context matter when estimating engine degradation from real multivariate sequence data.",

  implementation: [
    "Loaded and processed NASA N-CMAPSS HDF5 data, combining operating conditions, auxiliary variables, and physical sensor measurements into modeling-ready dataframes.",
    "Performed exploratory analysis on RUL distributions, cycle lengths, and sensor trajectories to understand degradation behavior and guide modeling choices.",
    "Split data by engine identity into train, validation, and test sets so entire trajectories stayed isolated across splits.",
    "Built feature-selection pipelines using correlation with RUL and random-forest feature importance to prioritize informative sensor and flight variables.",
    "Constructed sliding-window inputs over engine histories so models could use recent temporal context when predicting current RUL.",
    "Trained and evaluated a Ridge-regularized linear regressor, a tuned random forest regressor, a baseline GRU, and an Optuna-tuned GRU using RMSE, MAE, and NASA score.",
  ],

  challenges: [
    "RUL prediction depends on degradation history, so snapshot-based modeling alone can miss important temporal patterns.",
    "The dataset contains noisy, highly correlated sensor channels, making feature selection and model capacity important design choices.",
    "Generalization had to be measured at the engine level, not the sample level, to avoid leakage between train and test trajectories.",
    "Balancing interpretability, computational cost, and predictive accuracy required comparing simpler baselines against more expressive sequence models.",
  ],

  outcomes: [
    "The tuned GRU delivered the best overall performance, substantially outperforming the linear and random-forest baselines on held-out test engines.",
    "The project showed that sequence-aware modeling is well suited to turbofan degradation forecasting, where recent trajectory matters more than isolated measurements.",
    "The comparison framework created a strong baseline for future work on larger N-CMAPSS subsets, alternate recurrent architectures, and richer predictive-maintenance pipelines.",
  ],

  links: [
    { label: "GitHub", url: "https://github.com/VaibhavAttre/TurboFanMLProj" },
    { label: "LinkedIn", url: "https://www.linkedin.com/feed/update/urn:li:activity:7412530561971580928/?originTrackingId=811mHR5IPkKNI6iHrkYVEg%3D%3D" },
    { label: "View PDF", url: "/TurboFan-ML-Project.pdf" },
  ],
},



  {
  title: "UnifiedStay",
  slug: "unifiedstay",
  shortDescription:
    "Monorepo property-operations platform that unifies rental calendars, turnover workflows, and property-level financial tracking.",

  longDescription:
    "UnifiedStay is a full-stack short-term rental operations platform built as a TypeScript monorepo. It brings together workflows that are usually split across Airbnb, Vrbo, and manual back-office tools into one system: property setup, reservation management, calendar sync, conflict detection, turnover task generation, and financial reporting. The stack includes a React + Vite frontend, Fastify API, shared schema/types package, and a Prisma-backed PostgreSQL database. Channel mappings store iCal feeds and sync metadata, while a background job refreshes reservation data every 30 minutes. On top of the calendar layer, the platform supports availability blocks, cleaning workflows, payout imports, and property-level P&L tracking, making it a practical multi-domain operations system rather than a simple CRUD app.",

  techStack: [
    "TypeScript",
    "React",
    "Vite",
    "Fastify",
    "Prisma",
    "PostgreSQL",
    "Turborepo",
    "pnpm",
    "Tailwind CSS",
    "Docker",
  ],

  tags: [
    "full-stack",
    "monorepo",
    "property-management",
    "calendar-sync",
    "operations",
    "prisma",
    
  ],

  category: "full-stack",
  date: "2025 - 2026",
  status: "active",

  githubUrl: "https://github.com/VaibhavAttre/UnifiedStay",
  linkedinUrl: "https://www.linkedin.com/in/vaibhav-attre-89005024a/",

  featuredImage: {
    src: "/images/uf1.png",
    alt: "UnifiedStay dashboard",
    caption:
      "Unified reservation, task, and finance workflows for short-term rental operations.",
  },

  galleryImages: [
    {
      src: "/images/uf2.jpg",
      alt: "UnifiedStay dashboard view",
      caption:
        "A Turborepo workspace split across web, API, database, and shared packages.",
    },

  ],

  highlights: [
    "Unified multi-property calendar layer with iCal-based channel ingestion and booking conflict detection.",
    "Automatic recurring sync infrastructure that refreshes mapped channel calendars every 30 minutes and records sync status per connection.",
    "Turnover workflow generation that creates cleaning tasks from upcoming checkouts using property-specific timing rules.",
    "Integrated finance tooling for expenses, revenue records, payout import flows, and property-level profit-and-loss reporting.",
    "Shared schema and type packages that keep contracts aligned across the React frontend, Fastify backend, and Prisma data layer.",
  ],

  metrics: [
    { label: "sync cadence", value: "30 min" },
    { label: "workspace apps", value: "2" },
    { label: "core data models", value: "9" },
  ],

  architectureNotes: [
    "The codebase is organized as a Turborepo monorepo with separate web and API applications plus shared database and type/schema packages.",
    "The frontend uses React, Vite, Tailwind CSS, and modular page-level views for dashboard, calendar, properties, tasks, finance, and authentication flows.",
    "The backend is structured around Fastify feature modules for auth, property management, calendar operations, dashboard summaries, tasks, and finance.",
    "Prisma centralizes persistence through a PostgreSQL schema that models users, properties, units, channel mappings, reservations, availability blocks, tasks, expenses, and revenues.",
    "Channel integrations are normalized through iCal mappings, capability metadata, and stored sync state such as last successful sync timestamp and last sync error.",
    "Deployment is separated by concern, with the frontend configured for Vercel, the backend for Render, and Postgres hosted through Neon.",
  ],

  problem:
    "Short-term rental operations are usually split across listing channels, calendar feeds, spreadsheets, cleaner coordination, and financial exports. That fragmentation makes it harder to maintain booking correctness, coordinate turnovers, and understand property-level performance from a single source of truth.",

  implementation: [
    "Built the system as a pnpm + Turborepo workspace with a dedicated React web app, Fastify API service, Prisma database package, and shared TypeScript contracts.",
    "Implemented property, unit, and channel-mapping models so each rental can be connected to external platforms through iCal URLs and normalized into a common reservation view.",
    "Developed calendar services that load reservations and availability blocks over arbitrary date windows, convert them into unified calendar events, and mark overlapping records through conflict detection logic.",
    "Added a background sync scheduler using node-cron so mapped channels are refreshed automatically every 30 minutes, with support for initial sync on startup and persisted sync error tracking.",
    "Connected reservation data to operational workflows by generating turnover cleaning tasks from upcoming checkouts, using configurable property buffers to determine due times.",
    "Implemented finance flows for expenses, revenues, summaries, payout parsing, and property-level P&L calculations across configurable date ranges.",
    "Exposed structured API routes for authentication, properties, calendar events, reservations, blocks, conflicts, tasks, finance summaries, and reporting workflows.",
  ],

  challenges: [
    "External rental channels do not present data in a uniform application model, so the system has to normalize imported calendar information into consistent reservation records and conflict checks.",
    "Calendar correctness is operationally critical because overlapping bookings and stale channel state directly affect revenue and guest experience.",
    "Turnover automation cannot remain isolated from calendar logic; checkout timing, reservation state, and property-specific cleaning buffers all influence task generation.",
    "Financial visibility is more useful when tied to the same property graph as reservations and operational tasks, which requires keeping multiple domains aligned without duplicating state.",
    "A monorepo architecture improves shared typing and reuse, but it also requires careful separation of concerns so frontend, backend, and database code remain modular rather than tightly coupled.",
  ],

  outcomes: [
    "UnifiedStay demonstrates a product-shaped full-stack system with meaningful operational depth rather than a narrow demo feature.",
    "The repository shows end-to-end application design across frontend UX, backend modules, scheduled jobs, relational data modeling, and deployment configuration.",
    "The project establishes a strong example of shared typed contracts and multi-domain workflow integration across calendar, operations, and finance surfaces.",
    "The codebase provides a practical foundation for extending channel coverage, richer payout ingestion, messaging support, and broader property-management automation.",
    "Learned how to use Docker to architect databases and background workers in a way that supports local development and testing of complex backend features like scheduled jobs and database interactions.",
  ],

  links: [
    { label: "GitHub", url: "https://github.com/VaibhavAttre/UnifiedStay" },
    { label: "LinkedIn", url: "https://www.linkedin.com/feed/update/urn:li:activity:7417663757167878146/?originTrackingId=naCk46lLbtdaW710EGlHKA%3D%3D" },
  ],
},


{
  title: "TurboThrill: Procedural Racing Game",
  slug: "procedural-racing-combat-game",

  shortDescription:
    "Unity racing-combat game featuring procedural terrain, multithreaded chunk generation, AI navigation, GPU-instanced foliage, and physics-driven vehicle combat.",

  longDescription:
    "Procedural Racing Combat Game is a Unity-based project built with a team to explore game development, graphics programming, and real-time systems. The core idea was to create a replayable racing experience set on an infinite procedurally generated landscape, where the player drives a physics-based car, fights AI-controlled opponents, and navigates toward a finish line. A major focus of the project was building the world generation pipeline: Perlin-noise-based terrain, level-of-detail chunking, multithreaded mesh generation, and terrain texturing through shaders. Beyond world generation, the project also included AI pathfinding, GPU-instanced grass rendering, world-save serialization, projectile combat systems, minimap and waypoint logic, particle effects, camera transitions, and post-processing. The result was a technically ambitious game prototype that emphasized both replayability and learning across gameplay, rendering, optimization, and team-based development.",

  techStack: [
    "C#",
    "Unity",
    "Unity URP",
    "Shader Graph",
    "HLSL",
    "Compute Shaders",
    "JSON",
    "A*",
  ],

  tags: [
    "game-development",
    "unity",
    "graphics-programming",
    "procedural-generation",
    "shaders",
    "multithreading",
    "ai",
  ],

  category: "game-development",
  date: "2024",
  status: "shipped",

  githubUrl: "https://github.com/VaibhavAttre",
  linkedinUrl: "https://www.linkedin.com/in/vaibhav-attre-89005024a/",

  featuredImage: {
    src: "/images/turbothrill1.png",
    alt: "Procedural racing game terrain and vehicle view",
    caption:
      "Infinite terrain generation, shader-driven world rendering, and physics-based racing gameplay in Unity.",
  },

  galleryImages: [
    {
      src: "/images/turbothrill2.png",
      alt: "Starting Screen",
      caption:
        "The game starts with a menu where players can choose to start a new save or load an existing one. Each save corresponds to a unique seed that generates a specific world, allowing for replayability and exploration of different terrains.",
    },
    {
      src: "/images/turbothrill3.png",
      alt: "Procedural World Render",
      caption:
        "Showcases the procedural rendering of the world from developer + player perspective",
    },
    {
      src: "/images/turbothrill4.png",
      alt: "Grass and foliage rendering + Water shader",
      caption:
        "GPU-instanced grass and procedurally placed foliage improved visual density without overwhelming CPU-side performance.",
    },
  ],

  highlights: [
    "Built a multithreaded procedural terrain system using Perlin noise, chunked mesh generation, and level-of-detail rendering.",
    "Implemented shader-driven visuals including water, terrain texture blending, and an early grass pipeline before moving to GPU instancing.",
    "Optimized foliage rendering by replacing CPU-heavy spawning with GPU-instanced grass using compute, vertex, and fragment shaders.",
    "Added gameplay systems including AI pathfinding, vehicle combat, projectile physics, minimap navigation, health logic, and world saving.",
  ],

  metrics: [
    { label: "terrain system", value: "infinite" },
    { label: "render path", value: "GPU-instanced foliage" },
    { label: "world replayability", value: "seed-based" },
  ],

  architectureNotes: [
    "Terrain generation starts from pseudo-random noise maps configured by variables such as octaves, persistence, and lacunarity, which are converted into height values and then into mesh data.",
    "Mesh construction is separated into noise generation, triangle/normal/UV creation, and chunk-based level-of-detail requests so terrain can be generated efficiently as the player moves.",
    "The rendering stack combines Unity URP shader graph workflows with lower-level shader experimentation, including water rendering, terrain texturing, and GPU-driven grass generation.",
    "Gameplay systems connect world simulation and combat, including AI navigation, projectile physics, finish-line logic, minimap guidance, and health-based despawning.",
  ],

  problem:
    "The project aimed to build a replayable racing game that felt larger than a fixed handcrafted track while also serving as a learning platform for graphics, optimization, AI, and gameplay programming. Generating an expansive world in real time without sacrificing performance became the central technical challenge.",

  implementation: [
    "Built a Perlin-noise-based terrain pipeline that maps world coordinates to height values, converts them into mesh data, and generates visible terrain chunks on demand.",
    "Integrated multithreading and level-of-detail logic so terrain generation and mesh updates could scale more efficiently as the player traversed the world.",
    "Used Unity URP shader graph to build shaders for water, terrain texture blending, and early foliage rendering, then explored lower-level GPU techniques for performance optimization.",
    "Implemented GPU-instanced grass after identifying CPU bottlenecks with naïve foliage placement, working across compute, vertex, and fragment shader stages with transformation matrix math.",
    "Added world serialization so seeds and terrain-generation parameters could be saved as JSON and used to recreate prior worlds later.",
    "Built gameplay features including AI movement with A* pathfinding, a car turret, projectile bullet physics, a health system, particle effects, minimap logic, waypoints, and camera transitions.",
  ],

  challenges: [
    "Procedural terrain had to balance visual scale with runtime efficiency, which required careful use of chunking, culling, and level-of-detail.",
    "Grass and foliage initially consumed too many CPU resources, forcing a redesign toward GPU instancing and more advanced shader-based rendering.",
    "Working across gameplay code, rendering systems, and engine tooling meant constantly switching between higher-level Unity workflows and lower-level graphics concepts.",
    "Because the project was team-based, technical progress also depended on planning, communication, and keeping implementation goals aligned across the group.",
  ],

  outcomes: [
    "Delivered a functional prototype with procedural terrain, AI, physics-driven vehicle gameplay, combat systems, and a broad range of rendering features.",
    "Gained hands-on experience with multithreading, shaders, the GPU rendering pipeline, serialization, optimization, and game-system design.",
    "Used the project as a strong introduction to graphics programming and real-time engine development while also improving collaboration and scrum-based teamwork.",
  ],

  links: [
    { label: "GitHub", url: "https://github.com/VaibhavAttre/TurboThrill" },
    { label: "LinkedIn", url: "https://www.linkedin.com/pulse/turbothrill-unity-game-vaibhav-attre-rtdxc/?trackingId=LBPrwzpL7ooybfcLR3WYMQ%3D%3D" },
  ],
},


{
  title: "Persephone's Escape",
  slug: "persephones-escape",

  shortDescription:
    "2D action-platformer built in C# with a custom SDL-based game framework, featuring combat, enemy AI, level progression, score tracking, and a fully coded gameplay loop.",

  longDescription:
    "Persephone's Escape is a 2D action-platformer built in C# on top of a lightweight custom SDL-based game framework rather than a large commercial engine. The project centers on guiding Persephone through a hostile underworld-inspired world filled with platforming sections, enemy encounters, projectile combat, hazards, and a final boss sequence. What makes the project especially interesting is that it goes beyond a simple class assignment or scripted demo: it includes a start menu flow, player naming, persistent score handling, UI systems, animation handling, collision logic, level separation, enemy behaviors, health and charge mechanics, win/lose states, and custom asset/audio integration. The result is a game that reflects both gameplay programming and systems thinking, since much of the work involves wiring together engine utilities, rendering, input, collision, state management, and content loading into one coherent loop.",

  techStack: [
    "C#",
    "SDL2",
    ".NET",
    "Custom Game Framework",
    "2D Collision Systems",
    "JSON/File IO",
  ],

  tags: [
    "game-development",
    "csharp",
    "sdl2",
    "custom-engine",
    "2d-platformer",
    "gameplay-programming",
  ],

  category: "game-development",
  date: "2024",
  status: "shipped",

  githubUrl: "https://github.com/VaibhavAttre",
  linkedinUrl: "https://www.linkedin.com/in/vaibhav-attre-89005024a/",

  featuredImage: {
    src: "/images/pe1.png",
    alt: "Persephone's Escape gameplay scene",
    caption:
      "A custom-built 2D action-platformer with combat, hazards, enemy encounters, and layered game-state logic.",
  },

  galleryImages: [
    {
      src: "/images/startscreen.png",
      alt: "Persephone's Escape UI and gameplay systems",
      caption:
        "Menus, player-state tracking, health and charge systems, and moment-to-moment gameplay were implemented directly in C# on top of a custom SDL framework.",
    },
    {
      src: "/images/image.png",
      alt: "Persephone's Animations",
      caption:
        "Tile sheet consisting of self drawn art that would be animated by scrolling over it.",
    },
  ],

  highlights: [
    "Built a complete 2D action-platformer loop with menus, player control, hazards, enemies, boss encounters, win/lose states, and score tracking.",
    "Worked in C# on top of a custom SDL-based framework, handling rendering, input, audio, camera behavior, collision logic, and gameplay systems directly in code.",
    "Implemented combat and progression systems including projectile attacks, health and charge bars, enemy interactions, checkpoints/level transitions, and persistent score flow.",
    "Integrated game content such as textures, animation states, background layers, UI screens, audio, and file-backed score handling into a single playable experience.",
  ],

  metrics: [
    { label: "game style", value: "2D action-platformer" },
    { label: "framework", value: "custom SDL engine" },
    { label: "state flow", value: "menu to boss to scoreboard" },
  ],

  architectureNotes: [
    "The project is structured around a central game loop that updates menus, player state, enemies, hazards, world entities, UI elements, and end-state transitions depending on the current phase of play.",
    "Game objects are organized as entities with rendering and collision behavior, while supporting systems such as audio, text rendering, health bars, charge bars, and camera transforms operate as reusable engine-side utilities.",
    "The gameplay layer includes multiple interacting systems: player movement and jumping, collision with blocks and pits, NPC follow behavior, projectile combat, environmental hazards, collectibles, level separators, and a boss encounter.",
    "Persistent and menu-facing systems such as player naming, score display, and file-backed score reads/writes help the project feel like a real game product rather than only a mechanics prototype.",
  ],

  problem:
    "Many student games stop at isolated mechanics: a character can move, or enemies exist, or menus compile, but the experience does not fully connect. This project aimed to build a more complete and cohesive game by tying together platforming, combat, progression, UI, persistence, and game-state transitions inside a custom framework.",

  implementation: [
    "Built the gameplay loop in C# using a custom SDL-based engine layer for graphics, input, content loading, text rendering, and audio playback.",
    "Implemented the player controller with movement, jumping, gravity handling, floor logic, directional animation, and a charge-based mobility system.",
    "Added enemy entities with follow-radius logic, health bars, player collision handling, death behavior, and progression-aware interaction tied to the player's current level.",
    "Implemented combat systems including spear/projectile behavior, damage interactions, hazard collisions, and entity despawning after defeat.",
    "Created environment and progression logic through blocks, pits, sliding surfaces, flowers, fire hazards, level separators, and camera-aware rendering.",
    "Built menu and UX systems including a start menu, rules screen, credit screen, player name input, win/lose screens, and a scoreboard flow.",
    "Integrated file I/O for persistent score/stat handling so player outcomes could be written and later surfaced through the scoreboard interface.",
    "Connected textures, sprite animation, fonts, music, sound effects, and parallax/background presentation into a more polished end-to-end game experience.",
  ],

  challenges: [
    "Because the game sits on a lightweight custom framework rather than a full engine like Unity, more gameplay infrastructure had to be handled directly in code, including state transitions, asset flow, and low-level object coordination.",
    "Collision and movement logic needed to feel consistent across multiple object types such as platforms, hazards, enemies, projectiles, and level transitions.",
    "A game only feels complete when its systems connect properly, so menus, input, UI, persistence, and gameplay all had to work together rather than as isolated features.",
    "Balancing code organization across engine utilities and game-specific logic required thinking carefully about separation of responsibilities and update order.",
  ],

  outcomes: [
    "Delivered a playable 2D action-platformer with a real progression loop instead of a disconnected mechanics prototype.",
    "Strengthened experience in gameplay programming, engine-oriented thinking, collision systems, UI/game-state flow, and content integration.",
    "Showed the ability to work below the level of a commercial game engine by building on top of SDL and directly managing the systems that make a game feel cohesive.",
    "Created a project that is especially strong for a portfolio because it demonstrates both technical implementation and product-like completeness.",
  ],

  links: [
    { label: "GitHub", url: "https://github.com/VaibhavAttre/Persephones-Escape" },
  ],
},


  {
    title: "SudokuAIProject",
    slug: "sudoku-ai-project",
    shortDescription: "Sudoku generation and solving work spanning C++, Java, and Python implementations.",
    longDescription:
      "The public repository includes separate C++, Java, and Python shells plus generator code, suggesting a comparative Sudoku generation and solving project built across multiple language implementations.",
    techStack: ["C++", "Java", "Python"],
    tags: ["algorithms", "search", "multi-language", "sudoku"],
    category: "research",
    date: "2026",
    status: "active",
    githubUrl: "https://github.com/VaibhavAttre/SudokuAIProject",
    linkedinUrl: "https://www.linkedin.com/in/vaibhav-attre-89005024a/",
    featuredImage: {
      src: "/images/fpga-scope.svg",
      alt: "SudokuAIProject visualization",
      caption: "Solver and generator work represented as a structured systems panel.",
    },
    galleryImages: [
      {
        src: "/images/fpga-scope.svg",
        alt: "SudokuAIProject multi-language layout",
        caption: "Repository layout includes language-specific shells and generator logic.",
      },
    ],
    highlights: [
      "Maintains separate C++, Java, and Python shells in one repository.",
      "Includes generator code in addition to solver-facing interfaces.",
      "Useful as a comparative implementation project across language ecosystems.",
    ],
    metrics: [
      { label: "languages", value: "3" },
      { label: "generator", value: "included" },
      { label: "repo size", value: "2854" },
    ],
    architectureNotes: [
      "The repo is organized around multiple shells, which suggests direct comparison of implementation approaches rather than a single library surface.",
      "A separate generator component points to puzzle creation as well as solving logic.",
      "The project looks like a good fit for experimentation around heuristics, representation, and runtime tradeoffs.",
    ],
    problem:
      "Sudoku is a compact way to study search, generation, and implementation tradeoffs. The multi-language layout suggests the project was also useful for comparing language ergonomics and runtime behavior.",
    implementation: [
      "Built language-specific shells in C++, Java, and Python around shared problem space goals.",
      "Added a dedicated generator path alongside solving-oriented code.",
      "Structured the repo so implementations can be explored separately instead of hiding differences behind one abstraction.",
    ],
    challenges: [
      "Keeping multiple language implementations aligned can become harder than the core algorithm work itself.",
      "Generator quality and solver correctness have different failure modes and tuning needs.",
      "A comparative repo only pays off if the implementation boundaries stay understandable.",
    ],
    outcomes: [
      "The project gives the portfolio a smaller algorithmic entry that still reflects implementation discipline.",
      "It also shows breadth without abandoning the technical tone of the rest of the site.",
    ],
    links: [{ label: "GitHub", url: "https://github.com/VaibhavAttre/SudokuAIProject" }],
  },
  {
    title: "WebJam2024",
    slug: "webjam-2024",
    shortDescription: "3rd-place hackathon AI PhotoBooth web app with computer vision and live filters.",
    longDescription:
      "From the resume and repository, WebJam2024 was the 3rd-place AI PhotoBooth project: a hackathon build focused on computer vision and live visual effects in a web application setting.",
    techStack: ["JavaScript", "Computer Vision", "Web"],
    tags: ["hackathon", "computer-vision", "interactive", "web"],
    category: "hackathon",
    date: "2024",
    status: "shipped",
    githubUrl: "https://github.com/VaibhavAttre/WebJam2024",
    linkedinUrl: "https://www.linkedin.com/in/vaibhav-attre-89005024a/",
    featuredImage: {
      src: "/images/orbit.svg",
      alt: "WebJam2024 AI PhotoBooth",
      caption: "A fast-turnaround web build around live filters and vision effects.",
    },
    galleryImages: [
      {
        src: "/images/orbit.svg",
        alt: "WebJam2024 project panel",
        caption: "Hackathon delivery focused on live interaction and rapid iteration.",
      },
    ],
    highlights: [
      "Placed 3rd at WebJam.",
      "Built around computer vision plus live filters.",
      "Represents quick-turn product execution under time pressure.",
    ],
    metrics: [
      { label: "placement", value: "3rd" },
      { label: "delivery mode", value: "hackathon" },
      { label: "repo language", value: "JavaScript" },
    ],
    architectureNotes: [
      "The project sits closer to rapid product iteration than your systems work, which makes it a useful contrast piece.",
      "Its main value is the combination of computer vision and real-time interaction in a constrained build window.",
      "It complements the rest of the portfolio by showing you can also ship quickly when the context changes.",
    ],
    problem:
      "Hackathon projects need to produce something interactive and legible quickly. This one used AI-photo-booth behavior and live filters to create a concrete user-facing result.",
    implementation: [
      "Built a real-time web application around image processing or vision-driven filter behavior.",
      "Focused on an interactive demo surface suitable for hackathon judging.",
      "Shipped a complete enough build to place in competition.",
    ],
    challenges: [
      "Hackathon timelines force tradeoffs between model quality, latency, and interface polish.",
      "Real-time media paths have very little tolerance for unstable UX.",
      "The project had to remain understandable and demoable under time pressure.",
    ],
    outcomes: [
      "The project placed 3rd and provides a credible hackathon example in the portfolio.",
      "It shows range without turning the site into a generic full-stack portfolio.",
    ],
    links: [{ label: "GitHub", url: "https://github.com/VaibhavAttre/WebJam2024" }],
  },
];

export const projectCategories = ["systems", "embedded", "infrastructure", "ml-systems", "research", "hackathon", "full-stack", "graphics"] as const;

export const projectsBySlug = Object.fromEntries(projects.map((project) => [project.slug, project]));


