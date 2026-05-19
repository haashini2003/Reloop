const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: "aashihashini111@gmail.com",
    pass: "mofw ynwg mzun tayi"
  }
});

transporter.sendMail({
  from: "RELOOP <aashihashini111@gmail.com>",
  to: "aashihashini111@gmail.com",
  subject: "Test Mail",
  text: "OTP test working"
}, (err, info) => {
  if (err) console.log("ERROR:", err);
  else console.log("SUCCESS:", info.response);
});