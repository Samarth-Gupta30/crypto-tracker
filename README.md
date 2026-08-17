# Crypto Tracker Dashboard

A modern cryptocurrency tracking application built with React, Vite, and Tailwind CSS. The app provides users with a clean and responsive interface to explore popular digital assets, search for specific cryptocurrencies, and view detailed historical price trends through an interactive charting experience.

## Overview

Crypto Tracker Dashboard is designed for users who want a fast, user-friendly way to monitor the crypto market. It combines a landing page, a curated dashboard of top coins, and a dynamic chart panel that updates based on the selected asset. The interface is optimized for clarity, ease of navigation, and quick market insights.

## Core Features

- Home Page experience with a top navigation bar and searchable cryptocurrency lookup through the search component.
- Dashboard view that presents a curated grid of trending or top-performing cryptocurrencies for quick market comparison.
- Interactive coin detail experience where selecting a cryptocurrency from the dashboard renders a historical price chart for that asset.
- Responsive layout built with Tailwind CSS for a clean, modern UI across desktop and smaller screens.
- Simple, lightweight front-end architecture using React components and routing for smooth navigation between page views.

## Tech Stack Used

- React
- Vite
- Tailwind CSS
- JavaScript / JSX
- React Router
- Recharts
- Axios

## Visual Previews

### Home Page

![Home Page](src/assets/screenshots/home.png)

### Dashboard Page

![Dashboard Page](src/assets/screenshots/dashboard.png)

### Detailed Chart View

![Detailed Chart](src/assets/screenshots/chart.png)

## Project Structure

- src/components
  - CoinChart.jsx
  - navbar.jsx
  - search.jsx
- src/pages
  - home.jsx
  - dashboard.jsx
  - market.jsx
  - profile.jsx
- src/context
  - ThemeContext.jsx

## Setup & Installation

Follow the steps below to run the project locally.

### 1. Clone the repository

```bash
git clone <repository-url>
cd crypto
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

This will launch the application in development mode, usually available at:

```text
http://localhost:5173
```

## Usage Notes

- Use the search bar on the Home page to quickly find a cryptocurrency.
- Navigate to the dashboard to browse curated crypto cards.
- Click on a specific cryptocurrency card to view its historical price chart and gain deeper market insight.

## License

This project is for educational and personal portfolio use unless otherwise specified by the project owner.
