import axios from 'axios';

// Base URL for the Open Trivia Database API
const API_BASE_URL = 'https://opentdb.com';

/**
 * Fetches all available categories from the API.
 * Returns an array of objects with id and name.
 */
export const getCategories = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api_category.php`);
    return response.data.trivia_categories;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};

/**
 * Fetches questions based on the selected configuration.
 * @param {number} amount - Number of questions to fetch.
 * @param {number} category - Category ID.
 * @param {string} difficulty - Difficulty level (easy, medium, hard).
 */
export const getQuestions = async (amount, category, difficulty) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api.php`, {
      params: {
        amount,
        category,
        difficulty,
        type: 'multiple', // We'll stick to multiple choice for this exercise
      },
    });
    
    // Check if the API returned questions successfully
    if (response.data.response_code === 0) {
      return response.data.results;
    } else {
      throw new Error('API returned no results. Try different settings.');
    }
  } catch (error) {
    console.error('Error fetching questions:', error);
    throw error;
  }
};
