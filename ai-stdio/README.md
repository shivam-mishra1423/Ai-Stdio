# AI Studio 🤖

5 AI features powered by Claude API — deployable on Vercel in 2 minutes.

## Features
1. 💬 **AI Chat** — Multi-turn conversation with Claude
2. 📝 **Text Summarizer** — Summarize any text
3. 🌐 **Translator** — Hindi ↔ English translation
4. 💻 **Code Helper** — Generate code from description
5. 🖼️ **Image Describer** — Describe any uploaded image

## Deploy on Vercel

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ai-studio.git
git push -u origin main
```

### Step 2: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New Project"**
3. Import your GitHub repo
4. Add Environment Variable:
   - Name: `ANTHROPIC_API_KEY`
   - Value: Your API key from [console.anthropic.com](https://console.anthropic.com)
5. Click **Deploy** ✅

## Local Development
```bash
npm install
cp .env.example .env.local
# Add your ANTHROPIC_API_KEY to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)
