const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !emailRegex.test(email)) {
    return res.json({ success: false, message: "Invalid Email Id" });
  }

  return res.json({ success: true, message: "Login Success" });
});

app.listen(4000, () => console.log("Server started on port 4000"));
