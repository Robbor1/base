/* require("./actividades/actividad3/import-export.js")
 */
/* import { greet } from "./actividades/actividad3/import-export.js";

console.log(greet("Roberto")); */

/* require("./actividades/actividad5/variables-entorno.js")
require("./actividades/actividad6/destructuring.js") */
/* require('./actividades/actividad7/callbacks.js') */
/* require('./actividades/actividad8/arrow-functions.js') */
/* require('./actividades/actividad9/01-ejemplo-basico-promise.js')
require('./actividades/actividad9/02-ejemplo-login-promise.js')
require('./actividades/actividad9/03-ejemplo-encadenamientopromise.js') */
/* const { } = require("./plugins"); */

/* const { 
    getPokemonById, 
    getPokemonById2, 
    getPokemonById3, 
    getPokemonById4,
    getPokemonById5
 } = require("./actividades/actividad10/promises");

 
console.log(getPokemonById(20));
getPokemonById2(5, (pokemon) => { 
    console.log( {pokemon} ); 
});
getPokemonById3(6, (pokemon) => { 
    console.log( {pokemon} ); 
});
getPokemonById4(7, (pokemon) => { 
    console.log( {pokemon} ); 
});
getPokemonById5(0).then((pokemon) => console.log( {pokemon} ))
.catch((error) => console.log("Porfavor, intente de nuevo"))
.finally(() => console.log("Proceso finalizado")); */

/* Importación de la actividad 11 */

/* const { getPokemonById } = require("./actividades/actividad11/async-await.js");

getPokemonById(0305)
.then((pokemon) => console.log( {pokemon} ))
.catch((error) => console.log("Porfavor, intente de nuevo"))
.finally(() => console.log("Proceso finalizado")); */


/* Importación de la actividad 12 */
/* require("./actividades/actividad12/tarea-async-await.js"); */

/* Importación de la actividad 13 */
/* const { } = require("./plugins");

const { getPokemonById } = require("./actividades/actividad13/sync-await-patronAdaptador.js");

getPokemonById(8)
  .then((pokemon) => console.log({ pokemon }))
  .catch((err) => console.log("Por favor intente de nuevo"))
  .finally(() => console.log("Finalizamos")); */


/* Importación de la actividad 14 */
const { } = require("./plugins");

const { getProductById } = require("./actividades/actividad14/axios");

getProductById(2)
  .then((product) => console.log({ product }))
  .catch((err) => console.log("Por favor intente de nuevo"))
  .finally(() => console.log("Finalizamos"));