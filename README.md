# ⚡ DevStack Analyzer

### Decode Your GitHub. Discover Your Developer Identity.

DevStack Analyzer is an AI-powered developer analytics platform that transforms GitHub activity into meaningful insights about a developer's coding journey, technical strengths, and engineering personality.

Connect your GitHub profile, analyze your repositories, explore coding statistics, and discover your developer personality through AI-generated insights.

🔗 **Live Application:** [devstackanalyzer.netlify.app](https://devstackanalyzer.netlify.app/)

📂 **Source Code:** [GitHub Repository](https://github.com/zaidKamboo/devstack)

---

## 🚀 Overview

DevStack Analyzer combines GitHub API integration, developer analytics, and generative AI to create an interactive developer intelligence experience.

The platform retrieves public GitHub profile and repository information, calculates development statistics, and uses AI to generate a personalized developer personality report.

Whether you are exploring your technical identity, evaluating your GitHub presence, or understanding your development patterns, DevStack Analyzer provides a more engaging way to visualize your developer journey.

---

## ✨ Key Features

### 🐙 GitHub Profile Analysis
- Analyze public GitHub profiles using a GitHub username.
- Retrieve GitHub profile information.
- Fetch public repositories.
- Access repository-level development metrics.
- Support analysis for guest users and authenticated users.

### 📊 Developer Analytics
- Total public repositories.
- Total stars earned.
- Total forks received.
- Most-used programming language.
- Programming language distribution.
- Repository activity scoring.
- Developer activity insights.

### 🤖 AI-Powered Developer Personality
- AI-generated developer personality classification.
- Personalized developer descriptions.
- Strength and weakness identification.
- Developer badges and personality labels.
- Contextual AI-generated insights.
- Structured AI responses using JSON.
- Fallback personality generation when AI processing fails.

### 🧠 Developer Intelligence Dashboard
- Interactive analytics dashboard.
- Visual representation of developer statistics.
- Programming language distribution.
- Development activity insights.
- AI personality report.
- Technical strengths and improvement areas.
- Recent activity presentation.

### 🔐 Authentication & User Management
- User registration and login.
- JWT-based authentication.
- Protected authentication flows.
- Admin registration with authorization middleware.
- User profile management.
- Profile image upload.
- Account deletion and logout.

### 📄 Developer Report
- Dedicated developer analytics report.
- AI personality summary.
- Developer insights and strengths.
- Print-ready report using browser print functionality.

### 🎨 Modern User Experience
- Dark, neon-inspired developer interface.
- Responsive dashboard layout.
- Interactive UI animations.
- Smooth scrolling experience.
- Animated statistics and visualizations.
- Toast notifications and user feedback.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, Vite |
| Styling | Tailwind CSS 4 |
| State Management | Redux Toolkit, React Redux |
| Routing | React Router |
| HTTP Client | Axios |
| Animation | Framer Motion, GSAP |
| Smooth Scrolling | Lenis |
| Charts & Analytics | Recharts |
| UI Components | Lucide React, React Icons |
| Data Selection | Reselect |
| Notifications | React Hot Toast |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| GitHub Integration | GitHub REST API |
| AI Integration | Groq API, OpenAI SDK |
| AI Model | Llama 3.1 8B Instant |
| Image Storage | Cloudinary |
| File Uploads | Multer |
| Deployment | Netlify |

---

## 🏗️ System Architecture

DevStack Analyzer follows a modular client-server architecture.

```text
                 ┌──────────────────────┐
                 │       User           │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │   React Frontend     │
                 │   Vite + Tailwind    │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │   Express Backend    │
                 │   REST APIs          │
                 └──────────┬───────────┘
                            │
            ┌───────────────┼────────────────┐
            │               │                │
            ▼               ▼                ▼
    ┌─────────────┐  ┌─────────────┐  ┌─────────────┐
    │ GitHub API  │  │  MongoDB    │  │  Groq AI    │
    │             │  │             │  │             │
    │ Profile &   │  │ Users &     │  │ Developer   │
    │ Repositories│  │ Analytics   │  │ Personality │
    └─────────────┘  └─────────────┘  └─────────────┘
```

### Analysis Workflow

1. User enters a GitHub username or uses their configured GitHub profile.
2. Backend retrieves public GitHub profile information.
3. Repository information is fetched through the GitHub API.
4. Analytics are calculated, including repositories, stars, forks, languages, and activity score.
5. AI generates a developer personality and personalized insights.
6. Authenticated users' profile, repository, and analysis information can be persisted in MongoDB.
7. The frontend displays the developer analytics dashboard and AI report.

---

## 📁 Project Structure

```text
DevStack/
│
├── backend/
│   ├── config/
│   │   ├── cloudinary.config.js
│   │   ├── db.config.js
│   │   ├── groq.config.js
│   │   └── multer/
│   │
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── analysis.service.js
│   │   │   ├── auth.controllers.js
│   │   │   └── github.controllers.js
│   │   │
│   │   ├── middlewares/
│   │   ├── models/
│   │   │   ├── AnalysisResult.model.js
│   │   │   ├── GithubProfile.model.js
│   │   │   ├── Repository.model.js
│   │   │   └── User.model.js
│   │   │
│   │   ├── routes/
│   │   │   ├── github.routes.js
│   │   │   └── user-model-routes/
│   │   │
│   │   ├── services/
│   │   │   ├── ai.service.js
│   │   │   └── github.service.js
│   │   │
│   │   └── utils/
│   │
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   └── home/
│   │   │
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── FeaturesPage.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   │
│   │   ├── store/
│   │   │   └── slices/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── utils.js
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- MongoDB database
- Groq API key
- Cloudinary account

### 1. Clone the Repository

```bash
git clone https://github.com/zaidKamboo/devstack.git

cd DevStack
```

### 2. Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file inside the `backend` directory.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

GROQ_API_KEY=your_groq_api_key

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Start the backend in development mode:

```bash
npm run d
```

For production:

```bash
npm run p
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend

npm install
```

Configure the backend API URL in:

```text
frontend/src/api.js
```

The current API client is configured with:

```javascript
const backendHost = axios.create({
  baseURL: "http://localhost:5000/api"
});
```

For local development, this URL can be used as configured. For production deployment, replace it with your deployed backend API URL.

Start the frontend:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

---

## 🔌 API Overview

The backend exposes REST endpoints organized into authentication, user, and GitHub modules.

### GitHub Analysis

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/github/analyze/:username` | Analyze a GitHub developer profile |

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| POST | `/api/auth/admin/signup` | Register an admin with authorization |
| POST | `/api/auth/logout` | Logout authenticated user |

### User Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/user/profile` | Retrieve user profile |
| PUT | `/api/user/profile` | Update user profile |
| DELETE | `/api/user/:userId` | Delete a user account |

---

## 🤖 AI Integration

DevStack Analyzer uses Groq's chat completion API with the `llama-3.1-8b-instant` model to generate developer personality reports.

The AI analysis uses GitHub metrics such as:

- Total repositories.
- Total stars.
- Top programming language.
- Developer identity information when available.

The response is structured into:

- Personality classification.
- Detailed developer description.
- Strengths.
- Weaknesses.
- Personality badge.
- Personalized technical insights.

A fallback response is also implemented to maintain a usable analysis experience when AI generation or response parsing fails.

---

## 📊 Analytics Methodology

The backend calculates developer statistics from fetched repository information.

| Metric | Description |
|---|---|
| Total Repositories | Number of repositories analyzed |
| Total Stars | Combined repository stars |
| Total Forks | Combined repository forks |
| Top Language | Most frequently occurring repository language |
| Language Distribution | Repository count grouped by language |
| Activity Score | Weighted score based on stars, forks, repository count, and recent repository updates |

The current activity score uses the following calculation:

```javascript
activityScore =
  totalStars * 2 +
  totalForks * 1.5 +
  totalRepositories +
  recentActivityScore;
```

Recent repository updates contribute additional points:

- Updated within 30 days: +5 points.
- Updated within 90 days: +2 points.

This is a project-defined indicator, not an official GitHub ranking.

---

## 🔐 Security & Configuration

Sensitive values should always be stored in environment variables.

Never commit:

- MongoDB connection strings.
- JWT secrets.
- Groq API keys.
- Cloudinary credentials.

The project uses authentication middleware and JWT-based authorization for protected operations.

Ensure `.env` files are excluded from Git version control.

---

## 🌱 Future Enhancements

Potential improvements for future versions:

- GitHub contribution graph analysis.
- Commit frequency and consistency analytics.
- Advanced repository quality metrics.
- Multi-language skill proficiency analysis.
- Historical developer analytics.
- Comparative developer benchmarking.
- Downloadable PDF developer reports.
- AI-generated personalized learning roadmaps.
- GitHub OAuth integration.
- Improved API caching and rate-limit handling.

---

## 👨‍💻 Author

**Zaid Kamboo**

Full Stack Developer | MERN Stack

- GitHub: [@zaidKamboo](https://github.com/zaidKamboo)
- Project Repository: [DevStack Analyzer](https://github.com/zaidKamboo/devstack)
- Live Application: [devstackanalyzer.netlify.app](https://devstackanalyzer.netlify.app/)

---

## 📄 License

No repository-level open-source license is currently specified.

---

<p align="center">
  <strong>Built with ❤️ by Zaid Kamboo</strong>
  <br />
  <em>Turn GitHub activity into developer intelligence.</em>
</p>