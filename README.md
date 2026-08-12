
# ProCode: The Interactive Coding Playground

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**ProCode** is a modern, feature-rich web application designed to provide an interactive and gamified learning experience for programmers. It serves as an online code editor and playground, supporting multiple languages and packed with features that make learning to code engaging and effective. This project was developed as a final year project, showcasing a full-stack application built with a modern, marketable technology stack.

## ✨ Features

- **Multi-Language Support**: Write and execute code in various popular languages including JavaScript, Python, C++, Java, and more, powered by the Piston code execution engine.
- **Interactive Code Editor**: A beautiful and powerful code editor based on CodeMirror/Monaco with syntax highlighting, and a dark theme.
- **Gamified Learning**:
    - **Quests & Streaks**: Engage in daily and weekly quests to maintain a coding streak and earn experience points (XP).
    - **Leaderboards**: Compete with other users and see your rank on the weekly leaderboard.
    - **Leagues**: Progress through different leagues as you accumulate XP.
- **Rich User Profiles**: Track your progress, view your current league, streak, and completed quests.
- **Real-time Feedback**: Get immediate output and error feedback from your code executions.
- **Responsive Design**: A beautiful and intuitive UI built with **Shadcn UI**, **Tailwind CSS**, and **React**, ensuring a seamless experience on both desktop and mobile devices.
- **Secure Authentication**: User authentication and data management handled by **Supabase**.

## 🚀 Tech Stack

This project is built with a modern, robust, and scalable technology stack.

- **Frontend**:
    - **Framework**: [React](https://react.dev/) with [Vite](https://vitejs.dev/)
    - **UI**: [Shadcn UI](https://ui.shadcn.com/) & [Tailwind CSS](https://tailwindcss.com/)
    - **Routing**: [React Router](https://reactrouter.com/)
    - **State Management**: [TanStack Query](https://tanstack.com/query/latest) for server state
    - **Code Editor**: [CodeMirror](https://codemirror.net/) / [Monaco Editor](https://microsoft.github.io/monaco-editor/)
- **Backend**:
    - **BaaS**: [Supabase](https://supabase.io/) (Authentication, Database, Edge Functions)
- **Code Execution**:
    - **Engine**: [Piston API](https://github.com/engineer-man/piston) for secure, multi-language code execution.
- **Deployment**:
    - The application is designed to be deployed on any modern hosting provider like Vercel, Netlify, or a custom server.

## 🏁 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v18.x or later)
- [npm](https://www.npmjs.com/) / [yarn](https://yarnpkg.com/) / [pnpm](https://pnpm.io/)

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/your-username/procode10.git
    cd procode10
    ```

2.  **Install NPM packages:**
    ```sh
    npm install
    ```

3.  **Set up your environment variables:**
    - Create a `.env` file in the root of the project by copying the example file:
      ```sh
      cp .env.example .env
      ```
    - Open the `.env` file and add your Supabase project URL and Anon Key. You can find these in your Supabase project's API settings.
      ```env
      VITE_SUPABASE_URL="YOUR_SUPABASE_URL"
      VITE_SUPABASE_ANON_KEY="YOUR_SUPABASE_ANON_KEY"
      ```

4.  **Run the development server:**
    ```sh
    npm run dev
    ```

The application should now be running on `http://localhost:5173`.

## 📸 Screenshots

*(Placeholder: Add screenshots of your application here to showcase the UI and features. For example: Login Page, Dashboard, Code Editor, Leaderboard, Profile Page)*

| Dashboard | Code Playground |
| :---: | :---: |
| ![Dashboard](link-to-your-screenshot.png) | ![Playground](link-to-your-screenshot.png) |


## 🔮 Future Work

ProCode is a strong foundation with many possibilities for future expansion.

- [ ] **AI-Powered Code Suggestions**: Integrate an AI assistant to provide hints, explain errors, and suggest improvements.
- [ ] **Collaborative Coding**: Allow multiple users to work in the same coding session in real-time.
- [ ] **More Languages & Frameworks**: Expand support for more programming languages and frontend frameworks (e.g., React, Vue challenges).
- [ ] **Custom Theming**: Allow users to customize the editor and application theme.
- [ ] **Social Features**: Implement features like following other users and sharing code snippets.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

Feel free to reach out if you have any questions or feedback!
