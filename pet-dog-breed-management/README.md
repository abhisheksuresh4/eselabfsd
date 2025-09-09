# Pet Dog Breed Management System

A React application built with Vite that displays dog breed information fetched from the Dog API.

## Features

- Fetches dog breed data from https://dogapi.dog/api/v2/breeds
- Displays breed information including:
  - Breed name
  - Description
  - Lifespan
  - Weight range
  - Hypoallergenic status
- Responsive card layout using Tailwind CSS
- Loading and error states
- Component-based architecture with props destructuring

## Technologies Used

- React 18
- Vite
- Axios for API calls
- Tailwind CSS (via CDN)
- JavaScript (ES6+)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to the provided local URL (usually http://localhost:5173)

## Project Structure

```
src/
├── components/
│   └── DogBreedCard.jsx    # Individual breed card component
├── App.jsx                 # Main application component
├── main.jsx               # Application entry point
└── index.css              # Global styles
```

## API

This application uses the Dog API (https://dogapi.dog/api/v2/breeds) to fetch breed information.