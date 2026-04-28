const express= require("express");
const fs = require("fs");
const path= require("path");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "protectaccess.html"));
});

const valName = /^(?!\d+$)[A-Za-z0-9]+$/;
const password = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{10,}$/;
const id = /^\d{12}$|^\d{3}-\d{3}-\d{3}-\d{3}$/;

app.post("/protectaccess", (req, res) => {
  let { name, pw, IDnumber } = req.body;
  let cleanID = IDnumber.replace(/[-.]/g, "");
  let starPassword = "*".repeat(pw.length);
  let validName = valName.test(name);
  let validPw = password.test(pw);
  let validID = id.test(IDnumber) && !IDnumber.includes(".");
  let resultHeading, headingClass;

  if (validName && validPw && validID) {
    resultHeading = "Successful";
    headingClass = "success";
  } else {
    resultHeading = "Access Denied Invalid Data";
    headingClass = "error";
  }

  const output = `${resultHeading}\nName: ${name}, Password: ${starPassword}, ID: ${cleanID}\n`;
  fs.writeFileSync("accessresults.txt", output);

  res.send(`
    <html>
      <head>
        <style>
          h1.success { color: green; }
          h1.error { color: red; }
        </style>
      </head>
      <body>
        <h1 class="${headingClass}">${resultHeading}</h1>
        <p>Name: ${name}, Password: ${starPassword}, ID: ${cleanID}</p>
      </body>
    </html>
  `);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});