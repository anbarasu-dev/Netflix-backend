export default function handler(req, res) {
  if (req.method === "POST") {
    const { email, password } = req.body;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return res
        .status(200)
        .json({ success: false, message: "Invalid Email Id" });
    }

    if (!password) {
      return res
        .status(200)
        .json({ success: false, message: "Password cannot be empty" });
    }

    return res.status(200).json({ success: true, message: "Login Success" });
  } else {
    return res.status(405).json({ message: "Method Not Allowed" });
  }
}
