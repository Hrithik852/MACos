# React Dock

A modern, minimalist macOS-style dock interface built with React and Vite. This project features a beautiful, interactive dock component that displays quick-access shortcuts to various applications and services.

## Features

- **Interactive Dock UI** - A sleek dock component inspired by macOS design
- **Quick Access Icons** - Shortcuts to GitHub, Notes, PDF, Calendar, Spotify, Mail, Links, and CLI
- **Responsive Design** - Built with Sass for flexible styling
- **Fast Development** - Powered by Vite with Hot Module Replacement (HMR)
- **Code Quality** - ESLint configured for React best practices

## Tech Stack

- **React** 19.1.1 - UI library
- **Vite** 7.1.7 - Build tool and dev server
- **Sass** 1.97.2 - CSS preprocessor
- **ESLint** 9.36.0 - Code linting

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd react-project
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open automatically at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start the development server with HMR
- `npm run build` - Build the project for production
- `npm run lint` - Run ESLint to check code quality
- `npm run preview` - Preview the production build locally

## Project Structure

```
src/
├── App.jsx           # Main application component
├── app.scss          # Global styles
├── main.jsx          # Application entry point
├── components/
│   ├── Dock.jsx      # Dock component with app shortcuts
│   └── dock.scss     # Dock-specific styles
└── assets/           # Project assets

public/
└── doc-icons/        # SVG icons for dock applications
```

## Components

### Dock Component
The main component that renders a footer-based dock with application shortcuts. Each icon represents a quick link to:
- GitHub
- Notes
- PDF
- Calendar
- Spotify
- Mail
- Links
- CLI

## Customization

### Adding New Icons
To add new application shortcuts to the dock:

1. Add the SVG icon to `public/doc-icons/`
2. Update src/components/Dock.jsx with a new icon div:
```jsx
<div className="icon <appname>"><img src="/doc-icons/<appname>.svg" alt="" /></div>
```
3. Add corresponding styles in src/components/dock.scss

### Styling
The project uses Sass for styling. Customize the dock appearance by editing:
- src/components/dock.scss - Dock-specific styles
- src/app.scss - Global styles

## Development

The project includes ESLint configuration for maintaining code quality. To lint your code:
```bash
npm run lint
```

## Build

To create an optimized production build:
```bash
npm run build
```

The build output will be in the `dist/` directory.

## License

This project is open source and available under the MIT License.
