import React, { useReducer, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import BookingPage from "./components/BookingPage";
import ConfirmedBooking from "./components/ConfirmedBooking";
import { initializeTimes, updateTimes } from "./reducers/timesReducer";
import { submitAPI } from "./api";
import "./App.css";

function App() {
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const dispatchOnDateChange = (date) => {
    dispatch({ type: "UPDATE_TIMES", payload: date });
  };

  const submitForm = (formData) => {
    const success = submitAPI(formData);
    if (success) {
      setBookingConfirmed(true);
    }
  };

  return (
    <div className="App">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/booking"
          element={
            bookingConfirmed ? (
              <ConfirmedBooking />
            ) : (
              <BookingPage
                availableTimes={availableTimes}
                dispatchOnDateChange={dispatchOnDateChange}
                submitForm={submitForm}
              />
            )
          }
        />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
