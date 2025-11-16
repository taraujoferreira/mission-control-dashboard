# Mission Control Dashboard

Mission Control Dashboard developed as part of the Untile Frontend Challenge.  
Built with React and TypeScript, and powered by real data from the SpaceX REST API.  
The project follows the design and functional requirements provided in the challenge specification.

---

## Features

### Launches
- Fetch launch data via `POST /launches/query`
- Search launches by name
- Filter by: All, Success, Failure, Upcoming
- Infinite scrolling with loading indicators
- Detailed launch view including:
  - Flight number
  - Rocket name and image
  - Mission details
  - Launchpad region
  - External links (Article, Webcast, Wikipedia)

### Favorites
- Add or remove launches as favorites
- Persist favorites using `localStorage`
- Dedicated Favorites page

### Rockets
- List all SpaceX rockets
- Search rockets by name
- Display information such as description, status, country, first flight

### Dark Mode
- Global light/dark mode toggle
- UI fully adapted to both themes

---

## Tests

Unit tests implemented for core application logic:

- SpaceX API logic → `src/api/spacex.test.ts`
- Favorites hook logic → `src/hooks/useFavorites.test.ts`

Run tests:

```bash
npm test
```

---

## Getting Started

### Install Dependencies
```bash
npm install
```

### Start Development Server
```bash
npm start
```

The application will be available at:
```
http://localhost:3000
```

### Build for Production
```bash
npm run build
```

---

## Available Scripts

### `npm start`
Runs the app in development mode.  
Open http://localhost:3000 to view it in the browser.

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run build`
Creates a production build in the `build` folder and optimizes React for best performance.

### `npm run eject`
Copies configuration files such as Webpack, Babel, and ESLint for full control.  
Not required for this challenge.

---

## Project Structure

```
src/
  api/            SpaceX API handlers
  hooks/          Custom hooks (favorites)
  components/     Reusable UI components
  pages/          Main application pages (Launches, Favorites, Rockets)
  assets/         Icons and images
  types/          To describe the structure of data from the API  
```

---

## Technologies Used

- React  
- TypeScript  
- React Router  
- SpaceX REST API  
- LocalStorage  
- Jest  
- React Testing Library  
- Create React App  

---

## Author

Tiago Ferreira  
