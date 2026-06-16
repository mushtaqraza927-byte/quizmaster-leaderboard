# Quiz Master - Project Specifications

Welcome to the **Quiz Master** application specifications. This document defines the architecture, features, data models, file hierarchy, and codebase details of the application.

---

## 🚀 Overview
**Quiz Master** is an interactive, responsive engineering and logical quiz application. It allows users to test their knowledge across multiple technical and general trivia categories, track their speed and accuracy, and compete for a spot on a persistent leaderboard.

* **Frontend Tech Stack:** React 19, TypeScript, Vite, Lucide React (for iconography).
* **Styling Paradigm:** Vanilla CSS (enhanced with custom glassmorphism effects, radial background gradients, CSS variables, and modern Outfit typography).
* **Data Persistence:** Local storage (`localStorage`) for preserving leaderboard scores.

---

## 🎨 Design & Aesthetics
The application incorporates premium modern design best practices:
* **Glassmorphism:** Semitransparent panels (`backdrop-filter: blur(16px)`) with subtle borders and shadows.
* **Vibrant Theme & Gradients:** Radial background visual effects and interactive hover glows using deep blues, cyans, and emerald greens.
* **Micro-Animations:** Fade-in transitions (`.fade-in`), slide-up panel entries (`.slide-up`), hover transformations, and pulsing warnings for low time.
* **Dynamic Elements:** A custom SVG circular countdown timer and live stats tracking.

---

## 🧩 Key Features

### 1. Home Screen
* **Category Selection:** A grid of cards presenting five distinct quiz topics with custom descriptions, visual indicators, and best scores.
* **Difficulty Badging:** Color-coded labels showing difficulty tier (Easy, Medium, Hard).
* **High Score Indicator:** Displays user's personal best score directly on each category card.

### 2. Quiz Interface
* **Fixed-length Quizzes:** 10 questions per quiz.
* **Circular Timer:** A 30-second ticking visual countdown timer per question.
* **Urgency Pulsing:** Timer turns orange (<15s) and red (<5s) with a scaling pulse animation when time is running out.
* **Live Score Badge:** Automatically counts correct answers in real-time.
* **Interactive Options:** Option buttons with instantaneous green (correct) or red (incorrect) visual feedback upon answering.
* **Explanation Box:** Shows a detailed educational breakdown of the concept once the question is answered or skipped.
* **Skip Navigation:** Allows skipping a question (records a `null` response).

### 3. Results Screen
* **Accuracy Dial:** A radial circular progress ring rendering accuracy percentage.
* **Performance Summary:** Metrics grid detailing time taken, average response speed, and a breakdown bar showing correct vs. wrong vs. skipped answers.
* **Incorrect Review List:** Displays all incorrectly answered questions, highlighting user's choice vs. correct choice, alongside the explanation text.
* **Leaderboard Qualification:** Automatically checks if the user's score qualifies for the top 5 ranking.

### 4. Leaderboard
* **Categorized Rankings:** Separate ranking tabs for each category.
* **Tie-breaker Sorting:** Sorts entries by highest score first, followed by accuracy, and lastly date/time.
* **Local Persistence:** Records data into browser storage under the key `mushtaq_quiz_leaderboard`.

---

## 📦 Directory Structure & Files Map

The project files are structured as follows:

```
mine-first project/
├── package.json              # Project configuration and dependency declarations
├── index.html                # Main HTML entry point
├── src/
│   ├── main.tsx              # React mounting root
│   ├── App.tsx               # Top-level screen navigation and layout state manager
│   ├── types.ts              # Domain TypeScript interfaces and types
│   ├── index.css             # Main styling system, tokens, animations and layout rules
│   ├── components/
│   │   ├── Home.tsx          # Welcome page and category selection list
│   │   ├── Quiz.tsx          # Quiz runner page with timer, options, and explanations
│   │   ├── Results.tsx       # Results analysis dashboard and leaderboard registration form
│   │   └── Leaderboard.tsx   # Leaderboard rank tables filterable by category
│   └── data/
│       └── questions.json    # JSON Database containing the pool of quiz questions
```

### File Details & Links
* [package.json](file:///C:/Users/musht/Desktop/agy2-projects/mine-first%20project/package.json): Defines React 19 dependencies, scripts, and Lucide React.
* [App.tsx](file:///C:/Users/musht/Desktop/agy2-projects/mine-first%20project/src/App.tsx): Manages routing (`HOME`, `QUIZ`, `RESULTS`), loaded category questions, state variables, and callbacks.
* [types.ts](file:///C:/Users/musht/Desktop/agy2-projects/mine-first%20project/src/types.ts): Declares domain types such as [Question](file:///C:/Users/musht/Desktop/agy2-projects/mine-first%20project/src/types.ts#L1), [QuizState](file:///C:/Users/musht/Desktop/agy2-projects/mine-first%20project/src/types.ts#L10), and [LeaderboardEntry](file:///C:/Users/musht/Desktop/agy2-projects/mine-first%20project/src/types.ts#L21).
* [Home.tsx](file:///C:/Users/musht/Desktop/agy2-projects/mine-first%20project/src/components/Home.tsx): Houses category configurations, difficulty definitions, and rendering logic for categories.
* [Quiz.tsx](file:///C:/Users/musht/Desktop/agy2-projects/mine-first%20project/src/components/Quiz.tsx): Operates countdown state, active options selections, and skips.
* [Results.tsx](file:///C:/Users/musht/Desktop/agy2-projects/mine-first%20project/src/components/Results.tsx): Renders stats dashboard, handles leaderboard name submit forms, and lists incorrect reviews.
* [Leaderboard.tsx](file:///C:/Users/musht/Desktop/agy2-projects/mine-first%20project/src/components/Leaderboard.tsx): Aggregates and displays ranked table arrays.
* [questions.json](file:///C:/Users/musht/Desktop/agy2-projects/mine-first%20project/src/data/questions.json): Stores the questions database.
* [index.css](file:///C:/Users/musht/Desktop/agy2-projects/mine-first%20project/src/index.css): Design system declarations, media queries, animations, custom scrollbars, and card properties.

---

## 🛠️ Data Schema & Models

### `Question`
Describes the structure of a single question instance within [questions.json](file:///C:/Users/musht/Desktop/agy2-projects/mine-first%20project/src/data/questions.json):
```typescript
interface Question {
  id: string;
  category: string;
  text: string;
  options: string[];
  correctAnswer: number; // Index (0-3)
  explanation: string;
}
```

### `LeaderboardEntry`
Stores leaderboard rows in `localStorage`:
```typescript
interface LeaderboardEntry {
  name: string;
  category: string;
  score: number;
  accuracy: number; // percentage (0-100)
  date: string;     // ISO timestamp
}
```

### `QuizState`
Tracks active quiz runs:
```typescript
interface QuizState {
  score: number;
  currentQuestionIndex: number;
  answers: { [questionId: string]: number | null };
  isAnswered: boolean;
  timeRemaining: number;
  isFinished: boolean;
  category: string | null;
  elapsedTime: number;
}
```

### Quiz Categories & Difficulties
* **Java Master** (`Java`) — **Medium**
* **Python Essentials** (`Python`) — **Easy**
* **Modern JavaScript** (`JavaScript`) — **Medium**
* **Data Structures & Algorithms** (`DSA`) — **Hard**
* **General Knowledge** (`General Knowledge`) — **Easy**
