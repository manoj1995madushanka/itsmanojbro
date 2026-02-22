# Portfolio Website

A premium, high-performance personal portfolio website built with React, Vite, and Tailwind CSS. This project showcases professional experience, skills, built tools, and a mock e-commerce store.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm (Node Package Manager)

### Installation
1. Clone the repository (if you haven't already):
   ```bash
   git clone <repository-url>
   cd Portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Project
**Note:** This project uses Vite. The default command to start the development server is `npm run dev`, not `npm start`.

To start the local development server:
```bash
npm run dev
```
Open your browser to `http://localhost:5173` (or the port shown in the terminal).

### Building for Production
To create an optimized production build:
```bash
npm run build
```
The output will be in the `dist/` directory.

To preview the production build locally:
```bash
npm run preview
```

## 📂 Project Structure

```
Portfolio/
├── public/              # Static assets (favicons, robots.txt)
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── Home/        # Home-page specific components (ContactSection, etc.)
│   │   └── Layout/      # Global layout (Navbar, Footer, Wrapper)
│   ├── data/            # Static data files (CV info, Store products)
│   ├── pages/           # Page views (Home, Resume, Tools, Store)
│   ├── App.jsx          # Main application component & Routing
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles & Tailwind directives
├── index.html           # HTML entry point
├── package.json         # Project metadata & scripts
├── tailwind.config.js   # Tailwind CSS configuration
└── vite.config.js       # Vite configuration
```

## 🛠 Technologies Used

- **Framework**: [React](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Routing**: [React Router](https://reactrouter.com/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **Charts**: [React Activity Calendar](https://github.com/grubersjoe/react-activity-calendar) (for GitHub graph)

## ✨ key Features

- **Dynamic Resume**: Experience and education data is centralized in `src/data/cvData.js` for easy updates.
- **Mock Store**: A demonstration of an e-commerce grid layout in `src/pages/Store.js`.
- **GitHub Integration**: Fetches and displays live contribution data.
- **Responsive Design**: Fully responsive layout optimized for mobile, tablet, and desktop.
- **Dark Mode**: Premium dark aesthetic by default.

## 📝 Customization

- **Personal Info**: Update `src/data/cvData.js` to change your bio, experience, and contact details.
- **Store Products**: Update `src/data/storeData.js` to change the products displayed in the store.
- **Styling**: Modify `tailwind.config.js` to change the color theme (currently using Cyan & Slate).
