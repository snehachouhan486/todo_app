require("dotenv").config();

const express = require("express");
const app = express();

const userRouter = require("./routes/routes");
const { connectDB } = require("./database/dbConnection");

app.use(express.json());
app.use("/api", userRouter);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();   // ⭐ pehle DB connect
    console.log("MongoDB Connected");

    app.listen(PORT, () => {
      console.log(`Server running on ${PORT}`);
    });

  } catch (error) {
    console.log(error);
  }
};

startServer();