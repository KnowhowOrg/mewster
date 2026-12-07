<p align="center"><img src="assets/banner.svg" alt="Mewster Café" width="100%"></p>

<p align="center">
<img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-e08a5b?style=for-the-badge">
<img alt="Vanilla JS" src="https://img.shields.io/badge/vanilla-JS-ffd86b?style=for-the-badge">
<img alt="Supabase" src="https://img.shields.io/badge/cloud%20save-Supabase-3ecf8e?style=for-the-badge">
<img alt="Netlify ready" src="https://img.shields.io/badge/deploy-Netlify-00c7b7?style=for-the-badge">
</p>

<p align="center"><b>Open a café. Adopt kittens. Decorate every room. Keep your cats happy — they grow old. 🐾</b></p>

<p align="center"><img src="assets/divider.svg" alt="" width="100%"></p>

## ✨ Features

| | |
|---|---|
| 🐈 **10 cat breeds** | Each with its own meows and lifespan |
| 🎨 **2D pixel-art café** | Top-down room drawn on a canvas, with wandering customers |
| 🪑 **Decorate** | Buy furniture, drag it anywhere, double-click to sell |
| 🔊 **Synthesized audio** | Breed-pitched meows, purrs, coins and a lo-fi loop. No audio files, all Web Audio |
| 🧭 **Animated nav** | Glass dock with a sliding pill and page transitions |
| ☁️ **Cloud save + leaderboard** | Anonymous [Supabase](https://supabase.com) sign-in, no account needed |
| ♿ **Reduced motion** | Animations switch off if your system asks for it |

<p align="center"><img src="assets/divider.svg" alt="" width="100%"></p>

<p align="center">
  <a href="https://mewster.netlify.app/"><img alt="Play now" src="https://img.shields.io/badge/▶%20PLAY%20NOW-mewster.netlify.app-e08a5b?style=for-the-badge"></a>
</p>

## 🚀 Run it

No build step. It is plain HTML, CSS and JS.

```bash
git clone https://github.com/KnowhowOrg/mewster.git
cd mewster
npx serve .        # or: python3 -m http.server 8000
```

Open the local address in your browser. The site uses absolute paths (`/css/style.css`), so serve it from the project root.

**Deploy:** drag the folder onto [Netlify Drop](https://app.netlify.com/drop), or connect the repo with no build command and publish directory `.`.

## ☁️ Supabase setup (optional)

The game works offline without this. For cloud saves and the leaderboard:

1. Create a Supabase project and put its URL and **publishable** key at the top of `js/fx.js`.
2. Run [`supabase.sql`](supabase.sql) in the SQL Editor.
3. Turn on **Authentication → Sign In / Providers → Allow anonymous sign-ins**.

Only the publishable key belongs in this repo. Never commit a secret or service-role key. Row Level Security in `supabase.sql` limits each player to their own save.

## 🗂️ Project layout

```
index.html  game.html  guide.html  404.html
css/style.css        styles, pixel theme, animations
js/game.js           game rules and state
js/world.js          2D pixel-art renderer (display only)
js/fx.js             audio, nav, effects, Supabase
supabase.sql         tables and security policies
assets/              animated README graphics
```

## 🐾 Credits

The idea for Mewster Café was inspired by **[KittenGame](https://github.com/NalinKadariya/KittenGame)** by **[@NalinKadariya](https://github.com/NalinKadariya)**, a kitten-themed console game written in Python. Thank you for the spark. 💛

## 📄 License

[MIT](LICENSE)

<p align="center"><img src="assets/divider.svg" alt="" width="100%"><br>made with 🧶 and way too many cats</p>
