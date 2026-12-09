
import myExpress from "express";
const myRouter = myExpress.Router();

import myUser from "../myschema/UserSchema.js";
import sanitizeInput from "../utils/sanitizeInput.js";
import regEmailTest from "../utils/regEmailTest.js";
import isAlphabetOnly from "../utils/isAlphabetOnly.js";
import charLength from "../utils/charLength.js";
import jwt from "jsonwebtoken";

import { body, validationResult } from "express-validator";

const JWT_SECRET = "mySuperSecretKey_12345";

myRouter.post(
  "/",
  [
    body("regEmail").isEmail().withMessage("Invalid email"),
    body("password").notEmpty().withMessage("Password is required"),
    body("regName").notEmpty().withMessage("Name is required")
  ],
  async (req, res) => {
    const resData = {};

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      resData.message = "Validation failed";
      resData.errors = errors.array();
      return res.json(resData);
    }

    try {
      let email_get = sanitizeInput(req.body.regEmail);

      if (regEmailTest(email_get) === 0) {
        resData.message = "Email is not valid";
        return res.json(resData);
      }

      let name_get = sanitizeInput(req.body.regName);

      if (isAlphabetOnly(name_get) === 0) {
        resData.message = "Name invalid: Only characters are allowed";
        return res.json(resData);
      } else if (charLength(name_get, 6, 35) === 0) {
        resData.message = "Name invalid: Number of characters should be from 6 to 35";
        return res.json(resData);
      }

      let password_get = sanitizeInput(req.body.password);

      const savingData = {
        regEmail: email_get,
        regName: name_get,
        password: password_get
      };

      let myNewUser = await myUser.create(savingData);

      const payload_data = {
        email: email_get,
        name: name_get,
        userType: "user"
      };

      const token = jwt.sign(
        payload_data,
        JWT_SECRET,
        { expiresIn: "1h" }
      );

      if (myNewUser) {
        resData.resStatus = "true";
        resData.message = "Registered Successfully.";
        resData.insertedData = savingData;
        resData.token = token;
      } else {
        resData.resStatus = "false";
        resData.message = "Error for Create/Insert Data";
      }

      return res.json(resData);

    } catch (e) {
      console.error("Error inserting user:", e);
      return res.status(500).json({ message: "Server error" });
    }
  }
);

export default myRouter;
