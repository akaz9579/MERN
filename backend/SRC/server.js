import express from "express";
import notesRoutes from "./routes/nodesRoutes.js";
import {connectDB} from "./config/db.js";

//npm run dev

// init the app
const app = express();

connectDB();


app.use("/api/notes", notesRoutes);


//set up server on host 
app.listen(5001, () => {
    console.log("Server started on PORT:5001")
});


