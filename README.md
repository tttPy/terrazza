# Terrazza Martini 2026 - The Digital Aperitivo

A luxurious, immersive web experience for Terrazza Martini's European events platform.

## Features

### 🗺️ Interactive Europe Map
- Beautiful grayscale/black & white SVG map of Europe
- Animated venue markers with pulse effects
- Click to explore venues across European countries
- "Visit Country" call-to-action for local pages (coming soon)

### 🎨 AI-Powered Image Transformation
- **Martinify**: Transform your photos with the iconic MARTINI aesthetic
  - Golden Italian lighting
  - Elegant aperitivo atmosphere
  - Premium lifestyle feel
- **Cinematic Mode**: Apply professional film-style effects
- Supports both OpenAI (DALL-E 3) and Google Gemini

### 🎵 Spotify Integration
- Embedded Martini Social Club playlist
- Curated soundscape for the perfect aperitivo moment

### 📸 Social Feed
- Instagram-style community grid
- Country labels showing content from France, Germany, Spain, and Poland
- Engagement stats and hover effects

## Setup

### Environment Variables

Create a `.env` or `.env.local` file with:

```env
# For Gemini AI features
API_KEY=your_google_gemini_api_key

# For OpenAI Martinify feature
OPENAI_API_KEY=your_openai_api_key
```

### Getting API Keys

1. **Google Gemini**: Visit [Google AI Studio](https://aistudio.google.com/) to get your API key
2. **OpenAI**: Visit [OpenAI Platform](https://platform.openai.com/api-keys) to get your API key

### Running the Project

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
tm_03/
├── App.tsx                 # Main application component
├── components/
│   ├── HeroIntro.tsx       # Entry animation
│   ├── ExperienceSection.tsx # Discover cards
│   ├── InteractiveMap.tsx  # Europe map with venues
│   ├── AperitivoAtHome.tsx # AI Lab with Martinify
│   └── SocialMusic.tsx     # Spotify + Instagram
├── services/
│   ├── geminiService.ts    # Google Gemini AI integration
│   └── openaiService.ts    # OpenAI integration for Martinify
├── constants.tsx           # Venue data and recipes
└── types.ts               # TypeScript definitions
```

## Technologies

- React 19
- TypeScript
- Tailwind CSS
- Google Gemini AI
- OpenAI DALL-E 3
- Spotify Embed API
- Vite

## Country Pages (Coming Soon)

The "Visit Country" feature will link to dedicated pages for:
- 🇮🇹 Italy
- 🇵🇱 Poland
- 🇩🇪 Germany
- 🇪🇸 Spain
- 🇧🇪 Belgium
- 🇫🇷 France

## License

© 2026 MARTINI & ROSSI. All rights reserved.
