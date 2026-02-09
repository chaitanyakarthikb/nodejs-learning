const express =require('express');

const app = express();

app.use(express.json())
// =======================GLOBAL MIDDLEWARE (it will run for every request)
app.use((req,res,next)=>{
    console.log("This is my middleware 1");
    next();
})
app.use('/test',(req,res,next)=>{
    console.log("This is my Router Middleware");
    next();
})


const customMiddleWare = (req,res,next)=>{
    console.log("This is my customMiddleWare");
    next();
}

const loggerMiddleware = (req,res,next)=>{
    console.log("This is my loggerMiddleware");
    next();
}
app.use(loggerMiddleware)


// =======CUSTOM MIDDLEWARE which will only run for /temp route, if customMiddleware does next then only it'll come to the current function (req,res)


app.get('/',(req,res)=>{
    return res.status(200).json({name:"Chaitanya"});
})


app.get('/temp',customMiddleWare,loggerMiddleware,(req,res)=>{
    return res.status(200).json({name:"Chaitanya"});
})
app.get('/test',(req,res)=>{
    return res.status(200).json({name:"Test"});
})

app.listen(8000,()=>{
    console.log("===========SERVER STARTED ON PORT 8000==========");
})