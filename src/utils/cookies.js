import Cookies from 'universal-cookie';

// Initialize universal-cookie with a default root path
const cookies = new Cookies(null, { path: '/' });

/**
 * Get a cookie value by name
 * @param {string} name 
 * @returns {*} 
 */
export const getCookie = (name) => {
  return cookies.get(name);
};

/**
 * Set a cookie value
 * @param {string} name 
 * @param {*} value 
 * @param {object} [options] - Additional options like expires, maxAge, secure, etc.
 */
export const setCookie = (name, value, options = {}) => {
  cookies.set(name, value, options);
};

/**
 * Remove a cookie by name
 * @param {string} name 
 * @param {object} [options]
 */
export const removeCookie = (name, options = {}) => {
  cookies.remove(name, options);
};

/**
 * Get all cookies as an object
 * @returns {object}
 */
export const getAllCookies = () => {
  return cookies.getAll();
};
