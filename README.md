# ID Card Generator

## Objective

Build a simple "ID Card Generator" web application using React and Vite. This project tests understanding of React fundamentals, including setting up a modern development environment, designing project architecture, creating reusable components, writing JSX, rendering lists, and passing data via props.

## Tech Stack

- **React** - Component-based UI library
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework

## Project Structure

```
src/
├── components/          # Part 1: Dedicated directory for reusable UI components
│   └── IdCard.jsx       # Part 2: Presentational component for single ID card
├── assets/              # Static assets (images, etc.)
├── App.jsx              # Part 2: Container component (CardList/App)
├── main.jsx             # Entry point with CSS import
└── index.css            # Part 4: Tailwind directives
```

## Features Implemented

### Part 1: Setup and Folder Architecture

- ✅ Initialized with Vite (`npm create vite@latest`)
- ✅ Cleaned up default boilerplate
- ✅ Organized files in logical structure with `components/` directory

### Part 2: Components and JSX

- ✅ **IdCard Component**: Displays image/avatar, name, role, ID number, department
- ✅ **App Component**: Container holding data and rendering multiple ID cards

### Part 3: Props and Rendering Methods

- ✅ **Data Array**: 4 person objects with id, name, role, department, avatar
- ✅ **List Rendering**: Uses `.map()` method to iterate over data
- ✅ **Props Passing**: Data passed down as props to IdCard components
- ✅ **Unique Keys**: Each rendered element has unique `key` prop

### Part 4: Styling

- ✅ **Boundaries**: Cards have borders and shadows
- ✅ **Typography**: Sensible font sizes and weights
- ✅ **Layout**: Profile picture separated from text content
- ✅ **Responsive**: Grid adapts to screen size

## How to Run

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Start development server**:

   ```bash
   npm run dev
   ```

3. **Open browser** to `http://localhost:5173/` (or assigned port)

## Component Details

### IdCard Component

```jsx
// Receives props: id, name, role, department, avatar
// Displays all required information with proper styling
```

### App Component

```jsx
// Contains people array with 4+ records
// Maps over array to render IdCard components
// Passes data via props with unique keys
```

## Custom Tailwind Functions

This project includes custom Tailwind CSS utilities and functions for enhanced card styling:

### Extended Theme

- **Custom Colors**: `card-border`, `card-text`, `card-text-light`
- **Custom Spacing**: `card-padding`, `card-margin`
- **Custom Font Sizes**: `card-title`, `card-subtitle`
- **Custom Shadows**: `card`, `card-hover`
- **Custom Backgrounds**: `card-gradient`

### Custom Plugin Utilities

- **`.card-base`**: Base card styling (white background, rounded corners, shadow)
- **`.card-hover`**: Hover effects (scale and enhanced shadow)
- **`.card-header`**: Gradient header styling
- **`.card-avatar`**: Circular avatar with border

### Usage Example

```jsx
<div className="card-base card-hover">
  <div className="card-header">
    <span>Employee</span>
  </div>
  <div className="card-padding">
    <img className="card-avatar" src="..." alt="..." />
    <h2 className="card-title text-card-text">Name</h2>
  </div>
</div>
```

## Styling Approach

- Tailwind CSS for utility classes
- Gradient backgrounds and hover effects
- Responsive grid layout
- Clean card design with proper spacing
