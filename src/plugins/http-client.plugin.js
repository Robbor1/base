/* // Objeto que coontiene la promesas hacia las URL
const httpClientPlugin = {
  get: async (url) => {
    const resp = await fetch(url);
    return await resp.json();
  },

  // Este código es por si se requiere a futuro:
  post: async (url, body) => {},
  put: async (url, body) => {},
  delete: async (url) => {},
};

module.exports = {
  http: httpClientPlugin, // Se agrego un alias = http
};
 */

const axios = require("axios");

const httpClientPlugin = {
  get: async (url) => {
    const { data } = await axios.get(url);
    return data;
  },

  // Este código es por si se requiere a futuro:
  post: async (url, body) => {},
  put: async (url, body) => {},
  delete: async (url) => {},
};

module.exports = {
  http: httpClientPlugin, // Se agrego un alias = http
};