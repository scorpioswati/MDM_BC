global.crypto = require('crypto').webcrypto;
const express = require("express");
const dotenv = require("dotenv").config();
const errorHandler = require("./middleware/errorHandler");
const validateToken = require("./middleware/validateTokenHandler");

const connectDB = require("./config/dbconnection");
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger-output.json');
const swaggerAutogen = require('swagger-autogen')();
const cors = require("cors");
const helmet = require("helmet");
const pinoHttp = require("pino-http");
const logger = require("./config/logger");
const port = process.env.PORT  || 5001;
const app = express();
connectDB();
app.use(express.json())
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
// app.use('/api/contacts', require('./routes/contactRoutes'))
// app.use('/api/users', require('./routes/userRoutes'))
//app.use("/api",validateToken)
app.use(helmet());
// app.use(cors({ origin: "http://103.25.131.16:5000" })); // your React dev URL
app.use(cors({
  origin:[
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://192.168.16.250:5000",
    "http://103.25.131.16:5000"
    ],
    methods:["GET","POST","PUT","DELETE","PATCH","OPTIONS"],
    allowedHeaders:["Content-Type","Authorization"]
}))
app.use(express.json({ limit: "1mb" }));
app.use(pinoHttp({ logger }));
app.use("/api", require("./routes/plantRoutes"));
app.use("/api", require("./routes/materialTypeRoute"));
app.use("/api", require("./routes/baseUnitRoute"))
app.use("/api", require("./routes/divisionRoute"))
app.use("/api", require("./routes/materialGrpRoute"))
app.use("/api", require("./routes/storageLocRoute"))
app.use("/api", require("./routes/divisionRoute"))
app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "MDM API running" });
});
app.use(errorHandler)
app.listen(port, () => {
    console.log(`Server listening to ${port}`)
})
