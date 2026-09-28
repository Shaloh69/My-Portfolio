# CONTENT — the only source of truth

> Copied verbatim from Section 3 of the build prompt. Every fact on the site must come from this file. Edit here first, then update `src/data/`.

## Identity
- **Name:** Shem Joshua Dumpor
- **Headline:** Full-Stack & AI Developer
- **Subheadline:** Python • FastAPI • Next.js • Computer Vision • APIs
- **Location:** Lapu-Lapu City, Cebu, Philippines. Open to remote work, including night shift (US hours).
- **Email:** dumporshemjoshua@gmail.com
- **GitHub:** https://github.com/Shaloh69 (34 public repositories)
- **LinkedIn:** [ADD LINKEDIN URL]
- **Photo:** assets-input/profile.jpg
- **Resumes (downloadable):** assets-input/resume-ai-developer.pdf, assets-input/resume-full-stack.pdf

## About
Freelance full-stack and AI developer since 2023, who has delivered 8 client projects as the sole developer, from requirements to deployment and handover. He builds Python AI services (FastAPI, Flask) and the APIs, dashboards and apps around them, including computer-vision systems running on real edge hardware (Raspberry Pi, ESP32). He keeps live systems healthy (self-hosting behind Cloudflare Tunnel, CI/CD, Docker, incident postmortems) and uses Claude Code with MCP every day. He's a 4th-year BS Computer Engineering student at the University of Cebu Lapu-Lapu and Mandaue (UCLM), expected to graduate in 2026–2027.

## At a glance (true stats, usable as game "achievements")
- 8 client projects delivered solo since 2023
- 4 Python FastAPI computer-vision services built and deployed
- Custom YOLO models trained for vehicles, bottles and safety gear
- Edge deployments on Raspberry Pi 4/5 and ESP32
- Documentation-first: READMEs, runbooks and postmortems
- 34 public GitHub repositories

## Skills
- **Languages:** Python, TypeScript, JavaScript (ES6+), SQL, Dart, Java, PHP, HTML5, CSS3
- **AI / ML:** PyTorch, Ultralytics YOLO (training and deployment), EfficientNet, InsightFace, OpenCV, CNN training
- **AI-assisted development:** Claude Code with MCP tools, prompt engineering, context engineering
- **Backend & APIs:** FastAPI, Flask, Node.js, Express, Fastify, REST API design, Socket.IO / WebSockets, Server-Sent Events, webhooks, JWT, Prisma, PayMongo API, Semaphore SMS API
- **Databases:** MySQL, PostgreSQL, Supabase (row-level security), SQLite, MongoDB
- **Cloud & DevOps:** Docker, Docker Compose, GitHub Actions CI/CD, Render, Vercel, Aiven, Cloudflare Tunnel, Tailscale, self-hosted servers
- **Frontend & Mobile:** React, Next.js, Tailwind CSS, shadcn/ui, Mantine, Three.js (project use in BEPVY/Solence), OpenLayers, Leaflet, Electron, Flutter
- **Testing & Tools:** pytest, vitest, Playwright, Postman, Git & GitHub, QGIS

## Experience
**Freelance Full-Stack & AI Developer** — Self-Employed, Remote — 2023 to Present
- Delivered 8 client projects end to end as the sole developer, from requirements and architecture to deployment and handover.
- Worked directly with clients from scoping through delivery; wrote system documentation, runbooks and incident postmortems.

## Featured client projects (each gets a case-study page, shown as a "quest")

### Road Sentinel — AI vehicle detection & blind-curve warning system
- **Repo:** https://github.com/Shaloh69/Road_Sentinel
- **Stack:** Python, FastAPI, YOLO26 (Ultralytics/PyTorch), Node.js, Express, Socket.IO, Next.js, MySQL, Raspberry Pi 4 & 5
- Built a FastAPI inference service running YOLO26 to detect 5 vehicle classes (car, motorcycle, bicycle, bus, truck) from two RTSP camera feeds, with homography-based speed estimation and a per-camera calibration tool.
- Designed the pipeline from Raspberry Pi edge cameras to the AI service, an Express REST + Socket.IO API, and a Next.js dashboard that drives LED warning signs on both road approaches.
- Added adaptive frame sampling to cut AI load in quiet traffic, webhook alerts (Slack, Discord, Zapier), an authenticated remote admin terminal, and a public status page.

### EcoCharge — AI recycling kiosk with charging rewards
- **Repo:** https://github.com/Shaloh69/EcoCharge---Bottle-Recycling-made-Anew
- **Stack:** Python, FastAPI, YOLO26, EfficientNet-B0, Node.js, TypeScript, Express, Prisma, MySQL, Next.js 15, Mantine, shadcn/ui, Flutter, ESP32 (ESP-IDF, FreeRTOS), Cloudflare Tunnel
- A reverse-vending kiosk that rewards PET-bottle recycling with phone-charging credits.
- Built a two-stage vision pipeline (YOLO26 detector → EfficientNet-B0 classifier) behind a FastAPI service, including the model-training scripts and dataset tooling.
- Designed the central TypeScript API (auth, credits, charging, device commands, SSE) serving a kiosk UI, a live-telemetry admin console, a Flutter app and ESP32 firmware.
- Migrated from Render, Aiven and Supabase to self-hosting behind Cloudflare Tunnel; diagnosed a production outage, wrote the postmortem and shipped the fix; added pytest, vitest and integration tests.

### EngiRent Hub — Smart rental-locker kiosk with AI item checks
- **Repo:** https://github.com/Shaloh69/EngiRent
- **Stack:** Python, FastAPI, Flask, OpenCV, Node.js, Express, Prisma, Socket.IO, MySQL, Next.js, Flutter, PayMongo, Raspberry Pi 5
- Built an 8-stage hybrid computer-vision service that verifies items weren't swapped or damaged at deposit and return, plus server-side face verification that fails closed.
- Integrated PayMongo checkout, security deposits, and Disbursements API payouts and refunds, with every amount computed server-side.
- Built the Next.js admin console for disputes and kiosk monitoring.

### Paglaum — Cooperative management system
- **Repo:** https://github.com/Shaloh69/PaglaumWebsit
- **Stack:** Python, Flask, MySQL, Jinja2, Bootstrap 5, Chart.js, InsightFace, Semaphore SMS API
- Built member, loan and reporting modules with admin dashboards and PDF, Excel and CSV exports.
- Added OTP login via SMS, InsightFace facial recognition for biometric loan verification, role-based access control, a full audit trail, and database connection pooling with health checks.

### AIRAT-NA — Smart tourist guide & fare estimator for Cebu
- **Repo:** https://github.com/Shaloh69/ARIAT-Na
- **Stack:** Node.js, TypeScript, Express, Turf.js, MySQL, Next.js 14, Leaflet, Flutter, Docker, Render, Raspberry Pi 4
- Built A* pathfinding over a GPS road network and a weighted-scoring recommendation engine that generates single- and multi-day itineraries with fares for 4 transport modes (taxi, bus, jeepney/van, tricycle).
- Shipped a Flutter app with text-to-speech voice guidance and offline itineraries, plus a Raspberry Pi kiosk that hands itineraries to phones by QR code.

### UCWays — Campus navigation kiosk & mobile web app
- **Repo:** https://github.com/Shaloh69/UCLM_OpenLayersMapping
- **Stack:** Next.js, TypeScript, Electron, OpenLayers, Node.js, GeoJSON, QGIS
- Improved load performance on large map datasets with code-splitting, lazy loading and optimized GeoJSON loading and styling.
- Built offline caching so routes keep working without a connection, QR handoff from kiosk to phone, and Dijkstra-based routing.

## Other client work (cards only)
- **EnergyGrid:** real-time energy monitoring and power-quality compliance platform. Next.js, Express/TypeScript, Socket.IO, MySQL, JWT. Repo: https://github.com/Shaloh69/EnergyGridSSR
- **BEPVY / Solence:** 3D lighting and electrical-wiring design tool with Philippine Electrical Code checks. Next.js, TypeScript, Three.js. Repo: https://github.com/Shaloh69/Solence---DLSU-Freestyle-Entry-System

## Personal projects
- **SafeWatch:** PPE-compliance and attendance monitoring. Custom-trained YOLO26m model for 5 PPE classes plus InsightFace recognition. FastAPI, Express, Next.js, Docker, MediaMTX. Repo: https://github.com/Shaloh69/SafeWatch
- **OCTA:** gamified learning platform (Octalysis framework) built with an LLM-assisted workflow (Claude Code with MCP tools, a staged prompt library with exit criteria, per-module context files). TypeScript, Fastify, PostgreSQL/Supabase with row-level security, Docker. Repo: https://github.com/Shaloh69/Octalysis---A-new-way-of-Learning
- **GoldenMunch POS:** point-of-sale system with a custom cake editor. React, Node.js, Electron (kiosk mode), Docker, GitHub Actions CI/CD, Render, Vercel. Repo: https://github.com/Shaloh69/GoldenMunch_POS-System-With-Custom-Cake-Editor
- **AutoHub:** car marketplace with a REST API documented in Postman. Repo: https://github.com/Shaloh69/AutoHub_
- **BlueWatt:** IoT system with an ESP microcontroller, server, proxy and Android app. Repo: https://github.com/Shaloh69/BlueWatt
- **DiAkoOi:** Filipino social-deduction party game (pre-alpha). Flutter, Fastify, PostgreSQL, Playwright. Repo: https://github.com/Shaloh69/DiAkoOI---Filipino-Designed-Imposter-Game
- **Unithrift:** [ASK SHEM FOR LINK AND DESCRIPTION]

## Education
BS Computer Engineering — University of Cebu Lapu-Lapu and Mandaue (UCLM) — expected 2026–2027
