// Fase 1: Ejemplo basico de callback

function greet(name, callback) {
    console.log('Procesando...');
    setTimeout(() => {
       callback(`Hola ${name}, bienvenido a Node.js`); 
    }, 2000);
       
}

function showMessage(message) {
    console.log(message);
    
}

greet('Rob', showMessage);


// Fase 2: Simulación de Login utilizando callbacks

const user = {
    username: 'admin',
    passoword: '1234'
}

function Login(user, callback) {
    setTimeout(() => {
        if (user.username === 'admin' && user.passoword === '1234') {
            callback(null, `Acceso concedido a ${user.username}`);
        } else {
            callback('Credenciales incorrectas', null)
        }
    }, 3000);
}

Login(user, (error, message) => {
    if (error) {
        console.log('Error', error);
    } else {
        console.log(message);
    }
});


// Fase 3: Callback Hell

function step1(next) {
    setTimeout(() => {
       console.log('Paso 1 completado');
       next();
    }, 1000);
}

function step2(next) {
    setTimeout(() => {
       console.log('Paso 2 completado');
       next();
    }, 1000);
}

function step3() {
    setTimeout(() => {
        console.log('Paso 3 completado');
     }, 1000);
}

// Mandamos a invocar a step1 y este invoca a step2 y este invoca a step3
step1(() => {
    step2(() => {
        step3();
    });
})