const express=require("express");

const app=express();
const cors=require("cors");
// const port = 5000;
const port = process.env.PORT || 5000;

require("dotenv").config();
const db_connect = require("./connect_db");
db_connect()



app.use(cors());

app.use(express.json());
app.use("/user", require("./Routes/user"));
app.use("/product", require("./Routes/product"));
app.use("/commande", require("./Routes/commande"));




app.listen(process.env.PORT, () => {
  console.log(`Server listening at http://localhost:${port}`);
});