import { decode } from 'html-entities';

/**
 * Utility function to decode HTML entities in strings.
 * The Open Trivia DB returns strings like "&quot;" instead of '"'.
 * Using the 'html-entities' library for robust decoding.
 */
export const decodeString = (text) => {
  return decode(text);
};
