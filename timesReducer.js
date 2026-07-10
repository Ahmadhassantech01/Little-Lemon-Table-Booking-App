import { fetchAPI } from "../api";

/**
 * initializeTimes: returns the available times for today, used as the
 * lazy initial state for the useReducer hook in App.js.
 */
export const initializeTimes = () => {
  return fetchAPI(new Date());
};

/**
 * updateTimes: reducer that recalculates available times whenever the
 * user picks a different reservation date.
 */
export const updateTimes = (state, action) => {
  switch (action.type) {
    case "UPDATE_TIMES": {
      const newDate = new Date(action.payload);
      return fetchAPI(newDate);
    }
    default:
      return state;
  }
};
