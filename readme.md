SANTIAGO BUITRAGO GOYENECHE 

FICHA:3407180 

## INTRODUCION A EXPRESS Y USAR CONCEPTOS DE JAVASCRIPT    

## LISTA DE COMANDOS 

npm install express

npm init -y

npm run dev : para iniciar el servidor 

comandos de sguridad: 

git config --global --list 


## //NOTAS 28/07/2026 


## Paramentos de Ruta 

const app = express()
const puerto = process.env.PORT || 3000;

app.get("/",(req,res)=>{
    res.send("Hola  3407180 del SENA")
})

app.listen(puerto,()=>{
    console.log(`Servidor funcionando en el puerto ${puerto}!!`);
})

## Parametos de Consulta

/send?phone=+57300XXXX

navegador 

PRODUCTOS/:CATEGORIAS //CODIGO

PRODUCTOS/LACTEOS?FECHAV=28/07/2026

app.get("/saludo/:nombre",(req,res)=>{
    res.send("Hola  3407180 del SENA")
    const fecha= req.query.fechav
}) 

PRODUCTOS/LACTEOS?FECHAV=28/07/2026&MARCA=ABCD123


*.jsonlista_pro[
    {id,nombre,cantidad,categoria}
    {id,nombre,cantidad,categoria}
    {id,nombre,cantidad,categoria}
]

*.jsonlista_libro[
    {id,ISBN,titulo,autor}
    {id,ISBN,titulo,autor}
    {id,ISBN,titulo,autor}
]

ordeb asc 

res.send() es un método de Express.js que sirve para enviar una respuesta al navegador 
o al cliente. Una vez que se ejecuta res.send(), la petición termina..