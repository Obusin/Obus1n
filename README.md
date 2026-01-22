# Obu's Video Portfolio

A minimalist, black-and-white portfolio website for showcasing Roblox game development work through videos. Built with the MERN stack (MongoDB, Express.js, React, Node.js) and optimized for smooth video presentation with a horizontally sliding carousel.

## 🎨 Features

- **Minimal Monochrome Theme**: Clean black-and-white layout inspired by modern developer portfolios
- **Video Portfolio Carousel**: Horizontally sliding interface to showcase video projects with smooth Framer Motion transitions
- **Modal Video Player**: Click any card to open a responsive video player (YouTube, Vimeo, or MP4)
- **Persuasive Design Elements**: Social proof, testimonials, trust indicators, and clear CTAs
- **Smooth Animations**: Performance-optimized transitions using Framer Motion
- **Responsive Design**: Fully responsive across all devices
- **Modern Tech Stack**: Built with React, Vite, Tailwind CSS + DaisyUI, Express, and MongoDB

## 🚀 Tech Stack

### Frontend
- React 18
- Vite (Build tool)
- Framer Motion (Animations)
- React Router DOM (Navigation)
- Axios (API calls)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS enabled

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (optional - sample data works without DB)

### Setup Instructions

1. **Install Backend Dependencies**
   ```bash
   cd server
   npm install
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd client
   npm install
   ```

3. **Configure Environment Variables**
   - The `server/.env` file is already configured with sensible defaults
     - `PORT` – port for the Express API (default: `5000`)
     - `MONGODB_URI` – connection string for MongoDB (optional; sample data works without DB)
   - For production builds, you can optionally define a frontend base URL in `client/.env`:
     - `VITE_API_BASE_URL=https://your-api-domain.com`
   - In local development, the frontend uses the Vite dev server proxy and talks to `http://localhost:5000` via `/api/...` paths

4. **Start the Backend Server**
   ```bash
   cd server
   npm run dev
   ```
   Server will run on http://localhost:5000

5. **Start the Frontend Development Server**
   ```bash
   cd client
   npm run dev
   ```
   Frontend will run on http://localhost:3000

## 🎯 Usage

### Without Database
The application works out of the box with sample project data. No MongoDB setup required for testing.

### With Database
If you want to use MongoDB:
1. Install MongoDB locally or use MongoDB Atlas
2. Update the MONGODB_URI in server/.env
3. The server will automatically connect to the database

### Adding Videos
The portfolio now treats each **project** as a **video entry**. To add a new video via the API when a database is connected:
```bash
POST http://localhost:5000/api/projects
Content-Type: application/json

{
  "title": "Your Video Title",
  "description": "Detailed description of the project showcased in the video",
  "shortDescription": "Brief one-line summary",
  "imageUrl": "https://example.com/hero-image.jpg",
  "thumbnailUrl": "https://example.com/thumbnail.jpg",
  "videoUrl": "https://www.youtube.com/embed/ScMzIvxBSi4",
  "videoType": "youtube", // one of: youtube | vimeo | mp4
  "duration": "3:45",
  "technologies": ["Lua", "Roblox Studio"],
  "features": ["Feature 1", "Feature 2"],
  "stats": {
    "visits": 1000000,
    "likes": 50000,
    "favorites": 20000
  },
  "category": "Showcase",
  "featured": true,
  "order": 1
}

> **YouTube & Vimeo**: use **embed URLs** (e.g. `https://www.youtube.com/embed/VIDEO_ID` or `https://player.vimeo.com/video/VIDEO_ID`) instead of watch-page URLs.
>
> **MP4 files**: set `videoType` to `"mp4"` and point `videoUrl` to a direct `.mp4` file, for example:
>
> `"videoUrl": "https://your-cdn.com/videos/demo.mp4", "videoType": "mp4"`

### Video Data Model

The `Project` model and the sample fallback data support these video-related fields:

- `videoUrl` (string, **required**) – YouTube/Vimeo embed URL or direct `.mp4` URL
- `videoType` (string, enum: `"youtube"`, `"vimeo"`, `"mp4"`) – controls how the player is rendered
- `thumbnailUrl` (string) – image used on the card and as the video poster
- `duration` (string) – human-readable video length, e.g. `"3:45"`

Other key fields that still apply:

- `title`, `description`, `shortDescription`
- `imageUrl` – large image used in some layouts
- `technologies` – array of strings
- `features` – array of strings
- `stats` – object with `visits`, `likes`, `favorites` (used as view/engagement metrics)
- `category` – high-level grouping for the project
- `featured` and `order` – control which videos are highlighted and in what order

> The legacy `gameUrl` field is now optional and can be omitted for pure video entries.
```

## 🎨 Customization

### Colors & Theme

- Global theme is defined via Tailwind + DaisyUI in `client/tailwind.config.js` (monochrome by default)
- Additional layout and typography tweaks live in `client/src/index.css`

You can adjust grays, borders, and glow effects there to shift the feel from ultra-minimal to slightly more expressive.

### Content
- **Hero Section**: Edit `client/src/components/Hero.jsx`
- **About Section**: Edit `client/src/components/About.jsx`
- **Services**: Edit `client/src/components/Services.jsx`
- **Testimonials**: Edit `client/src/components/Testimonials.jsx`
- **Contact Info**: Edit `client/src/components/Contact.jsx`

## 📱 Responsive Breakpoints

- Desktop: 1024px and above
- Tablet: 768px - 1023px
- Mobile: Below 768px

## 🌟 Key Features Explained

### Portfolio Video Carousel
- Horizontally sliding carousel of **video cards**
- Shows 1 video at a time on small screens and more on larger screens (depending on viewport width)
- Manual navigation with left/right buttons
- Optional auto-play with pause-on-hover behavior
- Dot indicators to jump directly to a specific video
- Smooth slide transitions using Framer Motion
- Video card layout includes thumbnail, title, description, duration, category/tags, and view metrics

### Persuasive Design Elements
- **Social Proof**: Client testimonials with ratings
- **Trust Indicators**: Satisfaction guarantee, security, fast turnaround
- **Clear CTAs**: Multiple call-to-action buttons throughout
- **Stats Display**: Showcase impressive numbers (visits, likes, etc.)
- **Professional Presentation**: Clean, modern design that builds credibility

## 🔧 Build for Production

### Frontend
```bash
cd client
npm run build
```
Build files will be in `client/dist/`

### Backend
```bash
cd server
npm start
```

## ☁️ Deployment & GitHub

### 1. Push to GitHub

1. Create a new GitHub repository.
2. Commit this project and push the code (both `client` and `server` folders) to your repo.

### 2. Backend deployment

Use any Node-friendly hosting provider (e.g. Render, Railway, Heroku, Fly.io):

1. Deploy the `server` folder as a Node/Express service.
2. Configure environment variables in the provider dashboard:
   - `PORT` – usually provided by the host
   - `MONGODB_URI` – only needed if you want to persist data in MongoDB instead of using sample data
3. Note the public API base URL, e.g. `https://your-api.onrender.com`.

### 3. Frontend deployment

For the React/Vite frontend you can use Vercel, Netlify, or GitHub Pages:

1. Build the frontend:
   ```bash
   cd client
   npm run build
   ```
2. Deploy the `client/dist` folder as static assets.
3. If your frontend and backend live on **different domains**, set a frontend env variable so the app knows where to call the API from production:
   - In `client/.env` (or the host’s UI):
     ```bash
     VITE_API_BASE_URL=https://your-api.onrender.com
     ```
   - Then configure the frontend fetch/axios calls to use this base URL (or run both frontend and backend behind one domain with `/api` proxied to the server).

> For pure static hosting (e.g. GitHub Pages) you still need an API somewhere (Express server or serverless functions) to serve the video list. The current project assumes an HTTP API at `/api/projects`.

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Support

For questions or support, please contact through the website's contact form.

---

Built with ❤️ for the Roblox and video creator community

