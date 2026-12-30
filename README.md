# Чисто и Светло | Cleaning Services Website

A responsive website redesign and content management prototype for a Bulgarian cleaning-services business. The project combines a public marketing website with a visual editing workspace designed for non-technical business owners.

**Portfolio release: v1.0** · Designed and developed by Vitaliy Simeonov with AI-assisted development.

[View the live portfolio demo](https://chisto-i-svetlo-redesign.radiantpatio513.chatgpt.site/) · [Visual editor](https://chisto-i-svetlo-redesign.radiantpatio513.chatgpt.site/admin/editor/)

## Features

- Responsive landing page, mobile navigation, service and area pages, price guidance and promotion scheduling.
- Services, packages, galleries, photo/video media and configurable before/after sliders, side-by-side comparisons or toggle views.
- A visual content editor with desktop/mobile preview and click-to-edit navigation.
- Review management and links to external review profiles (Google, Facebook, Domestina, Oink); actual review synchronization requires separate integrations.
- Quote requests with optional photo attachment, status management, and administrator authorization in the hosted implementation.
- Editable SEO metadata, semantic pages, sitemap and robots configuration. The portfolio demo intentionally remains noindex.
- Database schema and media-storage integration.

## Technology

Vanilla HTML, CSS and JavaScript; Node.js build script; Cloudflare Worker runtime; D1 database and R2 media storage. The original demonstration was built and hosted with ChatGPT Sites.

## Project structure

```text
src/                 Worker, public UI, admin UI, visual editor, demo assets
drizzle/             Database migration
tests/               Automated smoke tests
build.mjs            Self-contained Worker build
design_system.md     Visual design documentation
wrangler.example.jsonc  Example local-runtime configuration
```

## Getting started

Requires Node.js 20+ and npm. The build and tests need no third-party packages.

```bash
npm run build
npm test
```

To try the application with a local Cloudflare development runtime, install or use Wrangler through npm (requires internet access), initialize local storage and start the dev server:

```bash
npm run db:local
npm run dev
```

Open the localhost URL printed by Wrangler. Use `/admin/` or `/admin/editor/` to explore the demonstration interface. The local Wrangler runtime is an example configuration; the included smoke tests exercise the Worker with mock storage, not a deployed D1/R2 instance.

## Deployment and security

The published Sites demo is separate from this source release. The repository excludes its live database, uploads, customer inquiries, original logo asset, real contact details, account identifiers, deployment manifest and secrets. The public source uses a plain typographic placeholder logo and illustrative comparison images. No genuine customer reviews are bundled.

The standalone export defaults to **demo mode**. Trusted identity headers are ignored and live writes by administrators are denied. Quote submission is also disabled by default. The integration with ChatGPT Sites relies on a trusted authentication gateway; never enable `AUTH_MODE=sites` on an Internet-facing Worker that accepts untrusted identity headers. For independent production hosting, implement verified authentication and authorization, configure real D1/R2 bindings, secure secrets, review lead privacy and retention, configure notifications and social integrations, and enable indexing only after business approval. GitHub Pages alone cannot run the server-side application.

## Български

Проектът представя завършен портфолио прототип на уебсайт за почистващи услуги с публична част и визуален административен редактор. Демонстрационната версия позволява изследване и редактиране на съдържание в браузъра, без да се променя публикуваният сайт. Реалното публикуване на промени, входът за администратора, базата и файловете в оригиналната версия са свързани с управлявания хостинг на ChatGPT Sites.

Изходният код е подготвен за публично представяне, без лични данни, клиентски запитвания, ключове и специфични настройки на действащия хостинг. Оригиналното фирмено лого е заменено със семпъл надпис за публичния архив; оригиналният сайт не е променян.

## Rights

This repository is a portfolio source release, not an open-source license grant. The referenced business name and brand belong to their respective owner. The business name is used to identify the redesign project. No right to use the company's logo or other third-party assets is granted. The author has not selected a software license; public visibility is not permission to redistribute or reuse the code.
