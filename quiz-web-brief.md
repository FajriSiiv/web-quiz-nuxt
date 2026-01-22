# 🧠 Animated Nuxt Quiz App: Project Brief

## 📌 1. Project Overview
A modern, high-performance, and deeply interactive quiz application built on **Nuxt 3**. The signature feature is a **"Stack Card" UI** where questions are layered in 3D space, providing a tactile, app-like experience.

### 🎯 Key Goals:
- **Engagement:** High-quality animations to keep users interested.
- **Performance:** Instant transitions and optimized asset loading.
- **User Experience:** Intuitive interactions (click/swipe) and clear feedback.

---

## 🎨 2. Design & Animation Concept

### The "3D Stack" Logic
We simulate physical depth using CSS transformations and z-indexing:
| Layer | State | Visuals | Animation |
| :--- | :--- | :--- | :--- |
| **Top Card** (Active) | `index 0` | Opacity 100%, Scale 1.0, Z-30 | Slides out (Up/Fade) on answer. |
| **Middle Card** | `index 1` | Opacity 60%, Scale 0.95, Z-20 | Pops to front (Scale 1.0) when top exits. |
| **Bottom Card** | `index 2` | Opacity 30%, Scale 0.90, Z-10 | Moves to middle position. |

### Visual Style
- **Glassmorphism:** Using `backdrop-blur` for a modern, frosted glass look.
- **Micro-interactions:** Subtle haptic-like feedback on button clicks.
- **Dynamic Backgrounds:** Background color shifts based on the category or time remaining.

---

## 🛠 3. Technical Stack

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Core Framework** | **Nuxt 3 (Vue.js)** | SSR/SSG capabilities & Nitro engine. |
| **Styling** | **Tailwind CSS** | Utility-first styling and responsive design. |
| **State Management**| **Pinia** | Centralized quiz state, scoring, and user history. |
| **Animations** | **Vue TransitionGroup** | Native handling of list entry/exit. |
| **Extra Juice** | **GSAP / Motion One** | For advanced physics-based "spring" effects. |
| **Icons** | **Lucide Vue / Iconify** | Beautiful, consistent iconography. |
| **Assets** | **Nuxt Image** | Highly optimized image delivery. |

---

## 📊 4. Data Architecture

### Enhanced Question Schema
```json
{
  "id": "q1",
  "category": "Frontend",
  "difficulty": "Intermediate",
  "question": "Which hook is used for side effects in Vue 3 Composition API?",
  "options": ["useEffect", "onMounted", "watchEffect", "computed"],
  "correctAnswer": "onMounted",
  "explanation": "onMounted is used to run code after the component has been mounted to the DOM."
}
```

---

## 🏗 5. Component Architecture

1.  **`QuizLayout.vue`**: Main wrapper with dynamic backgrounds.
2.  **`CardStack.vue`**: Manages the logic of the sliding cards.
3.  **`QuestionCard.vue`**: Individual question UI with option buttons.
4.  **`ProgressBar.vue`**: Sticky top indicator of quiz progress.
5.  **`Timer.vue`**: Circular countdown timer for each question.
6.  **`ResultScreen.vue`**: Final breakdown with score and confetti.

---

## 🚀 6. Development Roadmap

- [ ] **Phase 1: Foundation** - Nuxt setup, Tailwind config, and basic Pinia store.
- [ ] **Phase 2: The Stack** - Implement the CSS/Vue transitions for the card layering.
- [ ] **Phase 3: Logic & Flow** - Question navigation, scoring, and timer integration.
- [ ] **Phase 4: Feedback & UX** - Correct/Wrong animations, sound effects, and result screen.
- [ ] **Phase 5: Polish** - Dark mode, responsive audit, and PWA configuration.

---

## 💡 7. "Level Up" Ideas (Proposals)

### 🔊 1. Audio Feedback
Add subtle "click", "success chime", and "oops" sound effects to make the app feel alive.

### 👆 2. Gesture Support
Allow users to swipe cards left/right to answer (or skip), mimicking popular card-based apps.

### 🏆 3. Leaderboard & Persistence
Use `localStorage` to save high scores or integrate a simple Supabase backend for a global leaderboard.

### 🌗 4. Dark Mode / Theme Switching
Support system themes or allow users to pick a "vibe" (Cyberpunk, Soft Pastel, Minimalist).

### 🎁 5. Rewards & Gamification
Add a "Streaks" system or "Badges" for perfect scores.

---

## 📅 Next Steps
1.  **Confirm Data Source:** Local JSON file or external API?
2.  **Choose Animation Engine:** Standard Vue Transitions or GSAP for that extra "bounce"?
3.  **Start Component:** Should we begin with the `CardStack.vue` logic next?
