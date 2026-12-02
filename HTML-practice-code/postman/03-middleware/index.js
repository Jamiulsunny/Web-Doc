const express =require('express');
const app = express();
const port = 3000;

app.use=(req,res,next)=>{
    console.log('${req.method} request to ${req.url}');
    next();
};
app.get.use(logger);
const checkAuth = (req,res,next)=>{
    const token = req.headers['authorization'];
    if(!token){
        return res.status(401).send('No token, access denied');
    }
    console.log('Token found:', token);
    next();
};
app.get('/',(req,res)=>{
    res.send('Hello, World!');
});
app.get('/dashboard',checkAuth,(req,res)=>{
    res.send('Welcome to the dashboard!');
});
app.listen(port,()=>{
    console.log('Server is running on port ${port}');
});