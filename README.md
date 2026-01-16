# Quiz React TypeScript App

A quiz application built with **React** and **TypeScript**, focused on mastering
`useReducer`, predictable state management, and clean component architecture.

This project was created as a learning project to understand how complex
UI state can be modeled using reducers and state machines.

---

## Features

- Fetches quiz questions from a mock API (json-server)
- State management using `useReducer`
- Explicit quiz state machine (`loading → ready → active → finished`)
- Score calculation and highscore tracking
- Countdown timer
- Clean separation between UI and business logic
- Fully typed with TypeScript

---

## Learning Goals

The main goal of this project was to:

- Understand `useReducer`
- Model application flow as a **state machine**
- Separate **domain logic** (reducer) from **UI components**
- Write predictable, testable React code

---

## Tech Stack

- React
- TypeScript
- Vite
- json-server (mock backend)

---

## Getting Started

```bash
npm install
npm run server
npm run dev
```

## Future Improvements

- Persist highscore in localStorage
- Add pause/resume functionality
- Add unit tests for the reducer
- Replace json-server with a real backend
