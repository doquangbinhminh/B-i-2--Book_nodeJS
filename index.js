const express = require("express");
const mongoose = require("mongoose");
const bookRouter = require("./routers/book");
const classRouter = require("./routers/class");
const userRouter = require("./routers/user")
const lendRouter = require("./routers/lend")



const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/uploads", express.static("uploads"));
// Kết nối MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/BookDB")
  .then(() => {
    console.log("Kết nối MongoDB thành công");
  })
  .catch((err) => {
    console.log(err);
  });

// Trang chủ
app.get("/", (req, res) => {
  res.send("Book API đang chạy");
});

// Router Book
app.use("/books", bookRouter);
app.use("/classes", classRouter);
app.use("/users",userRouter)
app.use("/lends",lendRouter)


// Chạy server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});