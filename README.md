# MoneyMatrix: Financial Tracking Dashboard

A modern, responsive, and intuitive financial dashboard application. Built with React and Vite, MoneyMatrix allows users to track their financial activity with rich data visualizations, insightful summaries, and an easy-to-use interface.

## Table of Contents
- [Features](#features)
- [Design Approach & Aesthetics](#design-approach--aesthetics)
- [Architecture & State Management](#architecture--state-management)
- [Setup Instructions](#setup-instructions)

## Features

- **Dashboard Overview**: Summary cards showing Total Balance, Income, and Expenses. Engaging visualizations including a balance trend area chart over time and a categorical spending pie chart.
- **Transactions Management**: Complete list of transactions that supports robust searching, filtering (by Income/Expense) and sorting (by Date or Amount). 
- **Insights Section**: Actionable intelligence based on your spending, highlighting the largest single expense, the top spending category, and the calculated savings rate.
- **Role-Based UI Simulation**: Switch between "Viewer" and "Admin" mode. Admin mode unlocks functionalities to add or edit transactions. 
- **Data Persistence & LocalStorage**: Your financial mock data, selected role, and configured theme preferences persist locally in your browser.
- **Dark Mode**: Fully supported, beautiful dark theme accessible via a top navigation toggle.
- **Export Functionality**: One-click download of your transaction history as structured JSON.

## Design Approach & Aesthetics

The UI prioritizes a clean, user-centric **glassmorphic** look and feel using pure modern CSS constraints. 
Design choices include:
- **Custom CSS Design System**: Utilizing CSS constants for color tokens, spacing, sizing, and shadows ensuring visual consistency. No major UI library limits the design!
- **Typography & Polish**: Utilized 'Inter' sans-serif modern font along with Lucide React icons for a professional touch. 
- **Graceful Animations**: Micro-interactions utilizing hover scale transitions, drop-shadow elevations, and staggered entrance layouts enhance overall polish.
- **Responsiveness**: Utilizes flexbox and CSS Grid layout techniques handling device breakpoints efficiently.

## Architecture & State Management

- **Vite + React Core**: Uses a lightweight foundation for fast HMR capability and modern JSX features. 
- **Context API (`AppContext.jsx`)**: Global state is securely managed here for:
  - Theme state (`light` or `dark`)
  - Role state (`viewer` or `admin`)
  - Array of user tracked transactions with full CRUD capabilities.
- **Utility Abstraction (`financeUtils.js`)**: All complex computations for statistics tracking and sorting logic are moved out of rendering components yielding improved maintainability. 
- **Recharts**: Handled robust data graphing capabilities for timeline trends and pie calculations.

## Setup Instructions

1. **Installation**:
   Inside the project directory, install dependencies:
   ```bash
   npm install
   ```
2. **Local Dev Server**:
   Start the provided Vite server:
   ```bash
   npm run dev
   ```
