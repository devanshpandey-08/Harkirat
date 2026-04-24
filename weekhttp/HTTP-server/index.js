// http server that supports 4 routes (/sum, /sub, /mul, /div)
//express is a external dependency, we need to install it using npm install express
//npm node package manager is a tool that helps us to manage our dependencies and also it helps us to run our server using npm start command, we need to add a script in package.json file to run our server using npm start command
// fs used to read file and express is used to create a server and handle the routes and requests
const express = require('express');
const app = express();
app.use(express.json()); // it will parse the json data sent by the client in the request body and make it available in req.body    
const port = 5500   

app.get("/sum", function(req, res){
    const a= parseInt(req.query.a); // it will get the value of a from the query string
    const b= parseInt(req.query.b); // it will get the value of b from the query string
    const sum = a+b;
    res.json({sum: sum}); // it will send the sum in json format to the client      
});
app.get("/sub", function(req, res){
    const a= parseInt(req.query.a);
    const b= parseInt(req.query.b);
    const sub = a-b;
    res.send("Subtraction of two numbers is: " + sub); // i t will send the subtraction of two numbers to the client in string format
});
app.get("/mul", function(req, res){
    const a= parseInt(req.query.a);
    const b= parseInt(req.query.b);
    const mul = a*b;
    res.send(mul);
});
app.get("/div/:a/:b", function(req, res){
    const a = parseInt(req.params.a);
    const b = parseInt(req.params.b);
    const div = a / b;
    res.send("Division of two numbers is: " + div);
});

app.listen(port); // it will remain start forever

// now all other are query parameters except division, in division we are using route parameters, so we can access the values of a and b using req.params.a and req.params.b respectively, in other routes we can access the values of a and b using req.query.a and req.query.b respectively.

// we can also use req.body to access the data sent by the client in the request body, but for that we need to use a middleware called body-parser, we can install it using npm install body-parser and then we can use it in our server like this: 
    