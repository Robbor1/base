/* console.log(process.env); */

const user = process.env.USER;
const password = process.env.PASSWORD;
const port = process.env.PORT;

console.log('Usuario:', user);
console.log('Password:', password);
console.log('Servidor corriendo en el puerto:', port);

const nodeEnv = process.env.NODE_ENV || "development";

/* console.log(nodeEnv); */

if (process.env.NODE_ENV === "production") {
    console.log("Production optimizations enable");
    
} else {
    console.log(`Running in ${nodeEnv} mode`);
    
}



