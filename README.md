# Proyecto Prueba Tecnica Jikkosoft

Proyecto de **prueba técnica** construido con **React + TypeScript + Vite** y estilos con **Tailwind CSS**.  
Implementa navegación por vistas con estado local (`useState`) y componentes modulares por sección.

<p align="left">
  <img alt="React" src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=212121&labelColor=61DAFB">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white">
  <img alt="Tailwind" src="https://img.shields.io/badge/TailwindCSS-3-06B6D4?logo=tailwindcss&logoColor=white">
</p>

---

## 🚀 Características

- SPA con secciones: **home**, **algorithm**, **library**, **blog**, **database**
- Navegación controlada con `useState` (sin router)
- Componentes y utilidades tipadas en **TypeScript**
- Estilos con **Tailwind CSS**
- Build y dev server con **Vite**

---

## 📦 Requisitos

- **Node.js** 18+
- **npm** 9+ (o pnpm/yarn)


## ▶️ Uso

```bash
npm install
npm run dev       # http://localhost:4200 (puerto que muestra Vite)
npm run build
npm run preview
```

## 🧱 Estructura del proyecto

```plaintext
projectoPruebajikkosoft/
├─ public/
│  └─ Pruebajikkosoft.jpg
├─ src/
│  ├─ apps/
│  │  ├─ AlgorithmApp.tsx
│  │  ├─ BlogApp.tsx
│  │  └─ LibraryApp.tsx
│  ├─ classes/
│  │  └─ LibrarySystem.ts
│  ├─ components/
│  │  ├─ BlogSystem.tsx
│  │  ├─ DatabaseSchema.tsx
│  │  ├─ HomePage.tsx
│  │  ├─ LibrarySystem.tsx
│  │  └─ TwoSumDemo.tsx
│  ├─ data/
│  │  └─ databaseSchema.ts
│  ├─ types/
│  │  └─ index.ts
│  ├─ utils/
│  │  └─ algorithms.ts
│  ├─ App.tsx
│  ├─ index.css
│  ├─ main.tsx
│  └─ vite-env.d.ts
├─ .gitignore
├─ eslint.config.js
├─ index.html
├─ package.json
├─ postcss.config.js
├─ tailwind.config.js
├─ tsconfig.app.json
├─ tsconfig.json
├─ tsconfig.node.json
└─ vite.config.ts
```
## 📸 Captura

### 🏠 Dashboard
![Home](public/DashboardPruebaTecnicaJikkosoft.png)


## 💡 Autor
**Rogelio Menco Benavides**  
📧 rogeliomenco4@gmail.com  
💼 [LinkedIn](https://www.linkedin.com/in/rogelio-menco/)  


