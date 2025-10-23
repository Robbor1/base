// ./actividades/actividad14/axios.js
const { http } = require("../../plugins/http-client.plugin");

const getProductById = async (id) => {
  try {
    const data = await http.get(`https://fakestoreapi.com/products/${id}`);
    return data;
  } catch (error) {
    throw new Error("Error al obtener el producto");
  }
};

module.exports = {
  getProductById,
};
