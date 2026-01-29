# apply.job 🚀

> AI-powered job application assistant that generates tailored portfolios and CVs for each job offer.

## 🎯 Overview

apply.job analyzes job offers using Claude AI and automatically generates:
- **Tailored portfolios** showcasing relevant experience
- **Custom CVs** optimized for each position
- **Shareable links** to send to recruiters
- **Match scoring** between your profile and job requirements

## 🛠️ Tech Stack

- **Runtime:** [Bun](https://bun.sh/) - Fast all-in-one JavaScript runtime
- **Framework:** [Astro](https://astro.build/) v4.x (SSR mode)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) v3.x
- **Database:** SQLite (via bun:sqlite)
- **ORM:** [Drizzle ORM](https://orm.drizzle.team/)
- **AI:** [Claude API](https://www.anthropic.com/claude) (Anthropic)
- **Linter/Formatter:** [Biome](https://biomejs.dev/)
- **TypeScript:** v5.x (strict mode)

## 📋 Prerequisites

- [Bun](https://bun.sh/) v1.x or higher
- [Anthropic API Key](https://console.anthropic.com/)

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd apply.job
```

### 2. Install dependencies

```bash
bun install
```

### 3. Set up environment variables

```bash
cp .env.example .env
```

Edit `.env` and add your Anthropic API key:

```env
ANTHROPIC_API_KEY=your_actual_api_key_here
```

### 4. Initialize database

```bash
bun run db:push
```

### 5. Run development server

```bash
bun run dev
```

Visit [http://localhost:4321](http://localhost:4321)

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `bun run dev` | Start development server |
| `bun run build` | Build for production |
| `bun run preview` | Preview production build |
| `bun run lint` | Lint code with Biome |
| `bun run format` | Format code with Biome |
| `bun run db:push` | Push database schema changes |
| `bun run db:studio` | Open Drizzle Studio (DB GUI) |

## 📁 Project Structure

```
apply.job/
├── .planning/              # Development planning docs
├── src/
│   ├── pages/             # Astro pages (routes)
│   ├── layouts/           # Reusable layouts
│   ├── components/        # UI components
│   ├── db/                # Database schema & client
│   │   ├── schema.ts      # Drizzle schema definitions
│   │   └── client.ts      # Database client
│   ├── ai/                # Claude AI integration
│   ├── styles/            # Global CSS & design tokens
│   │   └── global.css     # Tailwind directives
│   └── utils/             # Helper functions
├── public/                # Static assets
│   └── generated/         # Generated CVs & portfolios
├── drizzle/               # Database migrations
├── astro.config.mjs       # Astro configuration
├── tailwind.config.js     # Tailwind configuration
├── biome.json             # Biome (linter) config
├── drizzle.config.ts      # Drizzle ORM config
└── tsconfig.json          # TypeScript config
```

## 🗺️ Development Roadmap

See [.planning/MASTER_PLAN.md](.planning/MASTER_PLAN.md) for the complete development roadmap.

**Current Status:** ✅ Phase 1 - Setup & Infrastructure (Complete)

### Upcoming Phases:
- **Phase 2:** Database schema & models
- **Phase 3:** UI components & design system
- **Phase 4:** Onboarding flow
- **Phase 5:** AI integration (job analysis)
- **Phase 6:** Portfolio generator
- **Phase 7:** CV PDF generator
- **Phase 8:** Dashboard & management
- **Phase 9:** Integration & testing
- **Phase 10:** Polish & release

## 🧪 Development Workflow

This project follows **Gitflow**:

- `main` - Production-ready code
- `develop` - Integration branch
- `feature/*` - Feature development branches

## 🤝 Contributing

This is a personal project, but suggestions and ideas are welcome! Feel free to open an issue.

## 📄 License

[MIT](LICENSE) - See LICENSE file for details

## 🙏 Acknowledgments

- Built with [Astro](https://astro.build/)
- Powered by [Claude AI](https://www.anthropic.com/claude)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

---

**Made with ❤️ and AI assistance**
