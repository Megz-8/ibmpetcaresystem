import { getBookings, createBooking, deleteBooking } from "../api/api";

export const fetchBookings = async () => {
  try {
    const response = await getBookings();
    return response.data;
  } catch (error) {
    console.error("Error fetching bookings:", error);
    throw error;
  }
};

export const addBooking = async (data) => {
  try {
    const response = await createBooking(data);
    return response.data;
  } catch (error) {
    console.error("Error creating booking:", error);
    throw error;
  }
};

export const removeBooking = async (id) => {
  try {
    const res = await deleteBooking(id);
    return res.data;
  } catch (err) {
    console.error("Error deleting booking:", err);
    throw err;
  }
};
