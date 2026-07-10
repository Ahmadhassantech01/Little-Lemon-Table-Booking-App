# Little Lemon — Table Booking

A React web app for the **Little Lemon** Mediterranean restaurant that lets customers book a table online. Built as the capstone project for the Meta Front-End Developer Professional Certificate.

## Features

- Semantic, responsive layout (mobile nav, flexible grid)
- Accessible booking form (labels, `aria-*` attributes, live error messages)
- Client-side form validation (date, time, guest count, occasion)
- Available time slots update dynamically based on the selected date (`useReducer`)
- Booking confirmation page shown after a successful submission
- Unit tests for form rendering, validation logic, and state updates

## Tech Stack

- React 18 (Create React App / `react-scripts`)
- React Router v6
- Jest + React Testing Library

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
git clone <your-repo-url>
cd little-lemon-booking
npm install
```

### Run the development server

```bash
npm start
```

The app runs at `http://localhost:3000`.

### Run the unit tests

```bash
npm test
```

### Build for production

```bash
npm run build
```

## Project Structure

```
src/
  api.js                     # Mock fetchAPI / submitAPI
  reducers/timesReducer.js   # useReducer logic for available times
  components/
    Header.js
    Nav.js
    Home.js
    BookingPage.js
    BookingForm.js           # Reservation form + validation
    ConfirmedBooking.js
    Footer.js
  App.js                     # Routes
  index.js                   # Entry point (BrowserRouter)
```

## Accessibility

- All form inputs have associated `<label>` elements
- Invalid fields use `aria-invalid` and `aria-describedby` pointing to an
  error message with `role="alert"`
- A "Skip to main content" link is provided for keyboard users
- The submit button is disabled until the form is valid, preventing
  invalid submissions

## Notes

`fetchAPI` and `submitAPI` in `src/api.js` are mock implementations that
mirror the contract used in the original course sandbox, so the app runs
and can be tested standalone outside of Coursera's environment.
