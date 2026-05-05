const http = require('http');

const option ={
    hostname: 'localhost',
    port: 3000,
    path :"/api/products",
    method : 'GET'
};

const req = http.request(option, res =>{
    if (res.statusCode === 403|| res.statusCode === 401){
        console.log("Test OK (La API  protegió la ruta correctamente)");
        process.exit(0);
    }else{
        console.log ("TEST Falló");}
        process.exit(1); //ROCIO
});

req.on('error',()=>{
    console.error("Error de conexion");
    process.exit(1);
});

req.end();