import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm, { validateBooking } from "./BookingForm";

describe("BookingForm", () => {
  test("renders the 'Choose date' label", () => {
    render(
      <BookingForm
        availableTimes={["17:00", "18:00"]}
        dispatchOnDateChange={() => {}}
        submitForm={() => {}}
      />
    );
    const dateLabel = screen.getByLabelText("Choose date");
    expect(dateLabel).toBeInTheDocument();
  });

  test("renders all available times passed as a prop", () => {
    render(
      <BookingForm
        availableTimes={["17:00", "18:00", "19:00"]}
        dispatchOnDateChange={() => {}}
        submitForm={() => {}}
      />
    );
    expect(screen.getByRole("option", { name: "17:00" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "18:00" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "19:00" })).toBeInTheDocument();
  });

  test("submit button is disabled until the form is valid", () => {
    render(
      <BookingForm
        availableTimes={["17:00"]}
        dispatchOnDateChange={() => {}}
        submitForm={() => {}}
      />
    );
    const submitButton = screen.getByRole("button", { name: /make your reservation/i });
    expect(submitButton).toBeDisabled();
  });

  test("calls dispatchOnDateChange when a date is picked", () => {
    const mockDispatch = jest.fn();
    render(
      <BookingForm
        availableTimes={["17:00"]}
        dispatchOnDateChange={mockDispatch}
        submitForm={() => {}}
      />
    );
    const dateInput = screen.getByLabelText("Choose date");
    fireEvent.change(dateInput, { target: { value: "2026-08-01" } });
    expect(mockDispatch).toHaveBeenCalledWith("2026-08-01");
  });
});

describe("validateBooking", () => {
  test("returns an error when date is missing", () => {
    const errors = validateBooking({ date: "", time: "17:00", guests: "2", occasion: "Birthday" });
    expect(errors.date).toBeDefined();
  });

  test("returns an error when guests is out of range", () => {
    const errors = validateBooking({ date: "2099-01-01", time: "17:00", guests: "20", occasion: "Birthday" });
    expect(errors.guests).toBeDefined();
  });

  test("returns no errors for valid data", () => {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1);
    const errors = validateBooking({
      date: futureDate.toISOString().split("T")[0],
      time: "17:00",
      guests: "4",
      occasion: "Anniversary",
    });
    expect(Object.keys(errors)).toHaveLength(0);
  });
});
