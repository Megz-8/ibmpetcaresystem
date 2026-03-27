import { getPets } from "../api/api";

// Fetch all pets
export const fetchPets = async () => {
  try {
    const response = await getPets();
    return response.data;
  } catch (error) {
    console.error("Error fetching pets:", error);
    throw error;
  }
};