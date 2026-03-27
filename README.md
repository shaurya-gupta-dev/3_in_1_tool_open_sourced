# 3-in-1 Creator Tool

A minimal, open-source content creation tool for students and creators. Generate social media captions, hashtags, and rewrite video scripts — all powered by AI.

**Live demo:** *(add your Vercel URL here)*

![screenshot](./docs/screenshot-light.png)

---

## Features

- **Caption Generator** — AI-written captions tailored to your niche, vibe, and product
- **Hashtag Generator** — 10 viral, niche-targeted hashtags for any platform
- **Script Rewriter** — Rewrite scripts for YouTube, TikTok, and more with a high-retention hook
- **Dark mode** — Light/dark toggle with preference saved to `localStorage`
- **Keyboard accessible** — Proper focus management and labels throughout

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 + Vite 7 |
| Styling | Tailwind CSS v3 |
| Backend | Python + FastAPI (serverless on Vercel) |
| AI Model | `deepseek/deepseek-v3-0324` via HuggingFace Inference API |
| Deployment | Vercel |

---

## Getting Started

### Prerequisites

- Node.js ≥ 18
- Python ≥ 3.9
- A [HuggingFace](https://huggingface.co) account + API key

### 1. Clone the repo

```bash
git clone https://github.com/your-username/3in1-creator-tool.git
cd 3in1-creator-tool
```

### 2. Set up environment variables

```bash
cp .env.example .env
```

Open `.env` and fill in your HuggingFace API key:

```
HUGGINGFACE_API_KEY=hf_your_key_here
```

### 3. Install frontend dependencies

```bash
npm install
```

### 4. Install backend dependencies

```bash
pip install -r requirements.txt
```

### 5. Run locally

In **two separate terminals**:

```bash
# Terminal 1 — Frontend (http://localhost:5173)
npm run dev

# Terminal 2 — Backend (http://localhost:8000)
python -m uvicorn api.index:app --reload --port 8000
```

The Vite dev server proxies all `/api/*` requests to the FastAPI backend automatically.

---

## Deploying to Vercel

1. Push your repo to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add `HUGGINGFACE_API_KEY` in **Project Settings → Environment Variables**
4. Deploy — Vercel handles both the frontend build and Python serverless functions

---

## Project Structure

```
├── api/
│   ├── index.py          # FastAPI backend — all 3 AI endpoints
│   └── requirements.txt  # Python dependencies
├── src/
│   ├── App.jsx           # Main app — routing, state, dark mode
│   ├── index.css         # Design tokens (light + dark CSS vars)
│   └── components/
│       ├── ToolCard.jsx
│       ├── InputGroup.jsx
│       ├── GradientButton.jsx
│       ├── ResultDisplay.jsx
│       └── Loader.jsx
├── .env.example          # Environment variable template
├── vercel.json           # API rewrite rules for Vercel
└── vite.config.js        # Dev proxy config
```

---

## Contributing

Contributions are welcome! Here's how to get started:

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature-name`
3. Make your changes and commit: `git commit -m "feat: add your feature"`
4. Push to your fork: `git push origin feature/your-feature-name`
5. Open a Pull Request

Please follow the existing code style and keep PRs focused on a single change.

### Ideas for contributions

- [ ] Add more tools (bio generator, email writer, etc.)
- [ ] History of past generations
- [ ] Copy individual results from a list
- [ ] Language/locale support
- [ ] Rate limiting on the API

---

## License

MIT — see [LICENSE](./LICENSE) for details.
