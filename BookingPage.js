import React from "react";
import BookingForm from "./BookingForm";

const BookingPage = ({ availableTimes, dispatchOnDateChange, submitForm }) => {
  return (
    <main id="main-content">
      <BookingForm
        availableTimes={availableTimes}
        dispatchOnDateChange={dispatchOnDateChange}
        submitForm={submitForm}
      />
    </main>
  );
};

export default BookingPage;
