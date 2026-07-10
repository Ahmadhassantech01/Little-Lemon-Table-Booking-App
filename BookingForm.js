import React, { useState } from "react";

const OCCASIONS = ["Birthday", "Anniversary", "Engagement", "Business", "Other"];

// Exported separately so it can be unit tested without rendering the DOM.
export const validateBooking = (data) => {
  const errors = {};
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (!data.date) {
    errors.date = "Please choose a reservation date.";
  } else if (new Date(data.date) < today) {
    errors.date = "The date can't be in the past.";
  }

  if (!data.time) {
    errors.time = "Please choose a reservation time.";
  }

  const guests = Number(data.guests);
  if (!data.guests) {
    errors.guests = "Please enter the number of guests.";
  } else if (!Number.isInteger(guests) || guests < 1 || guests > 10) {
    errors.guests = "Number of guests must be between 1 and 10.";
  }

  if (!data.occasion) {
    errors.occasion = "Please select an occasion.";
  }

  return errors;
};

const BookingForm = ({ availableTimes, dispatchOnDateChange, submitForm }) => {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: "",
    occasion: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "date" && value) {
      dispatchOnDateChange(value);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateBooking(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      submitForm(formData);
    }
  };

  const isFormValid = Object.keys(validateBooking(formData)).length === 0;

  return (
    <form
      onSubmit={handleSubmit}
      className="booking-form"
      aria-labelledby="booking-form-heading"
      noValidate
    >
      <h1 id="booking-form-heading">Reserve a Table</h1>

      <div className="form-field">
        <label htmlFor="res-date">Choose date</label>
        <input
          type="date"
          id="res-date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          aria-required="true"
          aria-invalid={Boolean(errors.date)}
          aria-describedby={errors.date ? "res-date-error" : undefined}
        />
        {errors.date && (
          <span id="res-date-error" role="alert" className="error-message">
            {errors.date}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="res-time">Choose time</label>
        <select
          id="res-time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          aria-required="true"
          aria-invalid={Boolean(errors.time)}
          aria-describedby={errors.time ? "res-time-error" : undefined}
        >
          <option value="">Select a time</option>
          {availableTimes.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
        {errors.time && (
          <span id="res-time-error" role="alert" className="error-message">
            {errors.time}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="guests">Number of guests</label>
        <input
          type="number"
          id="guests"
          name="guests"
          min="1"
          max="10"
          value={formData.guests}
          onChange={handleChange}
          aria-required="true"
          aria-invalid={Boolean(errors.guests)}
          aria-describedby={errors.guests ? "guests-error" : undefined}
        />
        {errors.guests && (
          <span id="guests-error" role="alert" className="error-message">
            {errors.guests}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          name="occasion"
          value={formData.occasion}
          onChange={handleChange}
          aria-required="true"
          aria-invalid={Boolean(errors.occasion)}
          aria-describedby={errors.occasion ? "occasion-error" : undefined}
        >
          <option value="">Select an occasion</option>
          {OCCASIONS.map((occasion) => (
            <option key={occasion} value={occasion}>
              {occasion}
            </option>
          ))}
        </select>
        {errors.occasion && (
          <span id="occasion-error" role="alert" className="error-message">
            {errors.occasion}
          </span>
        )}
      </div>

      <button type="submit" className="btn-primary" disabled={!isFormValid}>
        Make Your Reservation
      </button>
    </form>
  );
};

export default BookingForm;
