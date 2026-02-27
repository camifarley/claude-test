# Project Overview

## What it does
This project is a **home electricity monitoring dashboard** built with React, Vite, and Tailwind. It visualizes energy usage and cost data in a clean UI:

- **Live usage** in kW plus cost per hour and comparison vs. average.
- **Consumption charts** with a toggle between *Today* (area chart) and *This week* (bar chart).
- **Device breakdown** showing which appliances are on and their percentage of total usage.
- **Cost summary** comparing month-to-month usage, plus a tariff schedule.
- **Status bar** with date/time, tariff badge, notifications, settings dropdown, and a **mobile-width preview** toggle.
- A **“Send to Figma”** action that triggers a capture if the Figma browser toolbar is available.
- Toast messages for user feedback.

All data is currently mocked, so the UI is consistent without any backend.

## How it’s structured

### Entry + App
- `index.html`: Root container for the React app.
- `src/main.jsx`: Boots React and mounts `<App />`.
- `src/App.jsx`: Composes the layout, wires state (mobile view toggle + toast), and passes data to components.

### UI Components
- `src/components/StatusBar.jsx`: Header UI, tariff badge, settings dropdown, and “Send to Figma.”
- `src/components/CurrentUsage.jsx`: Live usage card with cost/hour and comparison.
- `src/components/UsageChart.jsx`: Recharts-based area/bar chart with a view toggle.
- `src/components/DeviceBreakdown.jsx`: Device list with per-device usage bars.
- `src/components/CostSummary.jsx`: Monthly comparison and tariff schedule cards.

### Data
- `src/data/mockData.js`: Hourly/weekly usage, device list, tariff schedule, and monthly summary.

### Styling
- `src/index.css`: Tailwind base styles.
- `tailwind.config.js`, `postcss.config.js`: Tailwind setup.

### Build tooling
- `vite.config.js`: Vite + React setup.
- `package.json`: React, Recharts, lucide-react (icons), Tailwind dev stack.
