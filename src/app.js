const express=require("express");

const app=express();


app.use(express.json());


const routes=
require("./routes/task.routes");


app.use(
"/api/v1",
routes
);


app.use(
require("./middleware/error.middleware")
);



module.exports=app;