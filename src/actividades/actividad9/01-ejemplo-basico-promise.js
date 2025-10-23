const promesaBasica = new Promise((resolve, reject) => {
    const exito = true;

    if (exito) {
        resolve("La operación fue exitosa.")
    } else {
        reject("Ocurrió un error en la operación.")
    } 
});

promesaBasica
.then(resultado => console.log("Then:", resultado))
.catch(error => console.log("Catch:", error));