const app= require("./src/app");
const mongodb=require("./src/db/db");

mongodb();


app.listen(3000,()=>{
    console.log("server is running on port 3000")
})