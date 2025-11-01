# Gorlami Decoco - Pizza Restaurant Order Page

A full-stack React project built as part of the [Complete Intro to React v9](https://frontendmasters.com/courses/complete-react-v9/) course by Brian Holt on Frontend Masters.

## 📚 About This Project

This project was created while learning React and modern web development practices. It demonstrates:

- React 19 with hooks and modern patterns
- TanStack Router for routing
- TanStack Query for server state management
- Vite for fast development and building
- Vitest for testing
- Fastify backend API
- SQLite database

## 🏗️ Project Structure

```
gorlami-decoco/
├── api/              # Backend API (Fastify + SQLite)
│   ├── server.js
│   ├── package.json
│   ├── pizza.sqlite  # SQLite database (auto-generated)
│   └── public/       # Static assets
│       ├── pizzas/   # Pizza images
│       ├── style.css
│       ├── gorlami_decoco.svg
│       └── Pacifico-Regular.ttf
├── frontend/         # React frontend
│   ├── src/
│   │   ├── routes/   # TanStack Router routes
│   │   ├── api/      # API client functions
│   │   ├── __tests__/# Test files
│   │   ├── App.jsx
│   │   ├── Cart.jsx
│   │   ├── Pizza.jsx
│   │   └── ...       # Other components
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js v22.17.1 or higher
- npm

### Installation

1. Clone the repository:

```bash
git clone https://github.com/panovark/order-pizza.git
cd gorlami-decoco
```

2. Install backend dependencies:

```bash
cd api
npm install
```

3. Install frontend dependencies:

```bash
cd ../frontend
npm install
```

### Running the Application

You need to run both the backend and frontend servers:

**Terminal 1 - Backend API:**

```bash
cd api
npm run dev
```

Backend will run on `http://localhost:8080`

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
```

Frontend will run on `http://localhost:5173`

## 🧪 Testing

Run tests in the frontend directory:

```bash
cd frontend
npm test              # Run tests in watch mode
npm run test:ui       # Run tests with UI
npm run coverage      # Generate coverage report
```

## 📦 Building for Production

**Frontend:**

```bash
cd frontend
npm run build
npm run preview      # Preview production build
```

## 🛠️ Technologies Used

### Frontend

- **React 19** - UI library
- **TanStack Router** - Type-safe routing
- **TanStack Query** - Server state management
- **Vite** - Build tool and dev server
- **Vitest** - Unit testing framework
- **@testing-library/react** - React testing utilities
- **Playwright** - Browser testing

### Backend

- **Fastify** - Fast web framework
- **SQLite** - Database
- **Pino** - Logging

## 📖 Learning Resources

- [Complete Intro to React v9](https://frontendmasters.com/courses/complete-react-v9/) - The course this project is based on
- [React Documentation](https://react.dev/)
- [TanStack Router](https://tanstack.com/router)
- [TanStack Query](https://tanstack.com/query)
- [Vite](https://vitejs.dev/)

## 👨‍🏫 Course Author

**Brian Holt** - [Twitter](https://twitter.com/holtbt) | [GitHub](https://github.com/btholt)

## 📝 License

This is a learning project created for educational purposes.

## 🙏 Acknowledgments

Thanks to Brian Holt for creating an excellent React course and Frontend Masters for providing quality educational content!
