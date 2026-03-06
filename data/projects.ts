import { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    title: "tiny-os",
    slug: "tiny-os",
    shortDescription: "RV64 operating system with traps, Sv39 paging, preemption, and a disk-backed copy-on-write filesystem.",
    longDescription:
      "tiny-os is your RISC-V operating system project built in C and run under QEMU. Based on the public repo, resume, and LinkedIn write-up, it includes Sv39 page tables, trap and syscall handling, timer-interrupt preemption, round-robin scheduling, a working shell, and a disk-backed copy-on-write filesystem with reflinks and snapshot plumbing.",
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
        src: "/images/tinyos.svg",
        alt: "tiny-os dashboard",
        caption: "A workstation-style view of allocator, trap, and disk activity.",
      },
      {
        src: "/images/tinyos-2.svg",
        alt: "tiny-os scheduler trace",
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
    shortDescription: "Edge-cloud surveillance pipeline with adaptive inference, on-device metrics, and cloud escalation.",
    longDescription:
      "SentinelQ is your edge-cloud home surveillance system from the resume: a low-cost platform running on Qualcomm Arduino UNO Q hardware, handling multiple camera streams and deciding when to keep inference local versus escalate to cloud analysis.",
    techStack: ["Python", "C++", "Next.js", "FastAPI", "PostgreSQL"],
    tags: ["edge-ml", "computer-vision", "full-stack", "surveillance"],
    category: "ml-systems",
    date: "March 2026",
    status: "active",
    githubUrl: "https://github.com/VaibhavAttre",
    linkedinUrl: "https://www.linkedin.com/in/vaibhav-attre-89005024a/",
    featuredImage: {
      src: "/images/sentinelq.svg",
      alt: "SentinelQ pipeline diagram",
      caption: "On-device inference, escalation logic, and cloud analysis path.",
    },
    galleryImages: [
      {
        src: "/images/sentinelq.svg",
        alt: "SentinelQ architecture",
        caption: "Adaptive inference path tuned for camera quality, latency, and connectivity.",
      },
    ],
    highlights: [
      "Handled 4+ simultaneous camera streams on-device.",
      "Reached 84% local accuracy and 90% cloud accuracy in the described pipeline.",
      "Included a debug endpoint with live feed and metrics plus an LLM assistant for threat summaries.",
    ],
    metrics: [
      { label: "camera streams", value: "4+" },
      { label: "local accuracy", value: "84%" },
      { label: "cloud accuracy", value: "90%" },
    ],
    architectureNotes: [
      "The system uses a branchy ResNet-style flow to decide when to exit locally and when to escalate to cloud inference.",
      "The product surface includes a Next.js frontend, FastAPI backend, PostgreSQL via Supabase, and traceable metrics endpoints.",
      "The project explicitly optimizes for bandwidth and latency constraints rather than assuming permanent cloud reachability.",
    ],
    problem:
      "The goal was to build a practical surveillance system that preserves responsiveness and bandwidth efficiency without giving up higher-accuracy cloud analysis when conditions justify it.",
    implementation: [
      "Built the product as a full stack application around inference, ingestion, metrics, and operator-facing controls.",
      "Used on-device inference for fast paths and escalated difficult or low-confidence cases to cloud analysis.",
      "Added text-command style threat summaries and local debugging endpoints to improve observability during development.",
    ],
    challenges: [
      "Balancing latency, connectivity, image quality, and accuracy requires explicit policy instead of a one-size-fits-all model path.",
      "Running several streams on constrained hardware pushed the design toward adaptive execution.",
      "The system had to be debuggable from both the edge device and the backend plane.",
    ],
    outcomes: [
      "SentinelQ became a concrete edge-cloud ML system instead of a pure model demo.",
      "The project demonstrates your overlap between low-level performance work and end-to-end product delivery.",
    ],
    links: [{ label: "LinkedIn", url: "https://www.linkedin.com/in/vaibhav-attre-89005024a/" }],
  },
  {
    title: "Telemetry Platform",
    slug: "telemetry-platform",
    shortDescription: "AWS-backed QEMU experiment runner for repeatable OS workloads, artifacts, and regression diffs.",
    longDescription:
      "This project, described in the resume, treats systems experiments like repeatable workloads. It runs QEMU workloads, captures artifacts such as kernel logs and metrics, stores them in cloud infrastructure, and supports regression-oriented comparisons across builds.",
    techStack: ["Python", "QEMU", "Docker", "AWS", "GitHub Actions"],
    tags: ["telemetry", "qemu", "cloud", "regression-testing"],
    category: "infrastructure",
    date: "2026 - Present",
    status: "active",
    githubUrl: "https://github.com/VaibhavAttre",
    linkedinUrl: "https://www.linkedin.com/in/vaibhav-attre-89005024a/",
    featuredImage: {
      src: "/images/memtrace.svg",
      alt: "Telemetry runner dashboard",
      caption: "Artifacts, run metadata, and regression comparison flows.",
    },
    galleryImages: [
      {
        src: "/images/memtrace.svg",
        alt: "Telemetry runner metrics view",
        caption: "A dashboard-oriented rendering of experiment outputs and diffs.",
      },
    ],
    highlights: [
      "Processed 200+ runs across 10 workloads.",
      "Stored kernel.log, run metadata, and metrics artifacts per execution.",
      "Connected local experiment automation to AWS SQS, EC2, S3, DynamoDB, and CI.",
    ],
    metrics: [
      { label: "runs", value: "200+" },
      { label: "workloads", value: "10" },
      { label: "artifact types", value: "3" },
    ],
    architectureNotes: [
      "The pipeline uses queued jobs, cloud workers, containerized QEMU runs, and durable artifact storage.",
      "Indexed metadata in DynamoDB makes experiments queryable and traceable after execution.",
      "GitHub Actions adds smoke and regression workloads into the development loop.",
    ],
    problem:
      "OS and systems work benefits from repeatable measurement, but ad hoc local runs make regression tracking difficult. This platform turns experiments into a structured pipeline.",
    implementation: [
      "Automated workload execution under QEMU and exported logs plus metrics into structured artifacts.",
      "Built a queued runner backed by AWS services so experiments could be dispatched and collected consistently.",
      "Added CI hooks so regression-oriented runs happen alongside code changes.",
    ],
    challenges: [
      "Experiment output has to stay structured enough for comparison, not just collection.",
      "Cloud orchestration and artifact traceability matter as much as the QEMU automation itself.",
      "The system needs to support enough workloads to be representative without becoming manually curated noise.",
    ],
    outcomes: [
      "You created a bridge between kernel experimentation and infrastructure-style telemetry discipline.",
      "The runner makes regression detection and artifact review far more systematic.",
    ],
    links: [{ label: "GitHub profile", url: "https://github.com/VaibhavAttre" }],
  },
  {
    title: "UnifiedStay",
    slug: "unifiedstay",
    shortDescription: "Unified short-term rental management platform with calendar sync, task generation, and finance tracking.",
    longDescription:
      "UnifiedStay is a monorepo application for managing Airbnb, Vrbo, and other rental channels from one dashboard. Based on the public README, it combines property management, unified calendars, conflict detection, turnover task generation, and finance tracking in a single system.",
    techStack: ["TypeScript", "React", "Fastify", "Prisma", "PostgreSQL"],
    tags: ["full-stack", "monorepo", "calendar-sync", "property-management"],
    category: "full-stack",
    date: "2025 - 2026",
    status: "active",
    githubUrl: "https://github.com/VaibhavAttre/UnifiedStay",
    linkedinUrl: "https://www.linkedin.com/in/vaibhav-attre-89005024a/",
    featuredImage: {
      src: "/images/orbit.svg",
      alt: "UnifiedStay dashboard",
      caption: "Calendar, tasks, and finance workflows across multiple channels.",
    },
    galleryImages: [
      {
        src: "/images/orbit.svg",
        alt: "UnifiedStay monorepo view",
        caption: "A full-stack platform split across web, API, and shared packages.",
      },
    ],
    highlights: [
      "Unified calendar sync across rental channels with conflict detection.",
      "Auto-generated cleaning tasks from checkout workflows.",
      "Finance tracking and P&L support per property.",
    ],
    metrics: [
      { label: "sync cadence", value: "30 min" },
      { label: "primary apps", value: "2" },
      { label: "core domains", value: "5" },
    ],
    architectureNotes: [
      "The monorepo uses React plus TypeScript on the frontend and Fastify plus Prisma on the backend.",
      "Shared packages and a database package keep types and persistence logic centralized.",
      "Deployment is split across Vercel for frontend, Render for backend, and Neon Postgres for data.",
    ],
    problem:
      "Managing short-term rental operations across separate channels creates fragmented calendars, duplicated tasks, and scattered financial visibility. UnifiedStay consolidates those operational surfaces.",
    implementation: [
      "Built a web frontend, API backend, database layer, and shared package structure in a Turborepo workspace.",
      "Added calendar sync via iCal-style channel integration and surfaced conflict views to operators.",
      "Connected turnover task generation and finance workflows to the same property-level data model.",
    ],
    challenges: [
      "Channel integration is operationally messy, so a shared system has to normalize multiple sources reliably.",
      "Calendar correctness and conflict handling are central to the product, not just nice-to-have features.",
      "Property management requires connecting operational tasks and financial reporting without duplicating state.",
    ],
    outcomes: [
      "UnifiedStay shows a practical product-oriented full-stack system alongside your lower-level work.",
      "The repo demonstrates real application structure, deployment planning, and multi-domain backend design.",
    ],
    links: [{ label: "GitHub", url: "https://github.com/VaibhavAttre/UnifiedStay" }],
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

export const projectCategories = ["systems", "embedded", "infrastructure", "ml-systems", "research", "hackathon", "full-stack"] as const;

export const projectsBySlug = Object.fromEntries(projects.map((project) => [project.slug, project]));

