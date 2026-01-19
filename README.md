# UX Studio - Contacts Management

A modern, beautiful contacts management web application built with Vue.js 3, TypeScript, and Vite.

## How to Run

### Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   - The app will be available at `http://localhost:5173`

### Prerequisites

- **Node.js 18+** and **npm**
- **Backend API** running on `http://localhost:8080/api` (required for full functionality)

### Other Commands

- **Build for production:**
  ```bash
  npm run build
  ```

- **Preview production build:**
  ```bash
  npm run preview
  ```

- **Run linter:**
  ```bash
  npm run lint
  ```

## Features

- ✨ Modern, responsive UI with gradient design
- 🔍 Real-time search functionality
- ➕ Add, edit, and delete contacts
- 📱 Mobile-friendly design
- 🎨 Beautiful card-based layout
- 💾 Local state management with Pinia
- 🔒 Type-safe with TypeScript

## Tech Stack

- **Vue 3** - Progressive JavaScript framework
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **Vue Router** - Client-side routing
- **Pinia** - State management
- **ESLint & Prettier** - Code quality

## Project Structure

```
src/
├── assets/          # Static assets and styles
├── components/      # Vue components
│   ├── ContactCard.vue
│   └── ContactModal.vue
├── router/          # Vue Router configuration
├── stores/          # Pinia stores
│   └── contacts.ts
├── views/           # Page views
│   └── HomeView.vue
├── App.vue          # Root component
└── main.ts          # Application entry point
```

## Figma Integration

This project is set up to work with Figma MCP (Model Context Protocol). You can:

- Fetch design context from Figma files
- Generate UI code from Figma designs
- Sync design tokens and components

To use Figma integration, ensure you have the Figma MCP server configured and authenticated.

## Development

- Run linting: `npm run lint`
- The app will be available at `http://localhost:5173`

## License

MIT
