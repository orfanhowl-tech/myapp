
import myExpress from "express";
const myRouter = myExpress.Router();

import myUser from "../myschema/UserSchema.js";
import { body, validationResult } from "express-validator";

myRouter.post(
  "/add-user",
  [
    body("email").isEmail(),
    body("name").notEmpty(),
    body("fname").notEmpty(),
    body("password").notEmpty(),
    body("status").notEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const newUser = await myUser.create({
        email: req.body.email,
        name: req.body.name,
        fname: req.body.fname,
        password: req.body.password,
        status: req.body.status,
      });

      res.json({ success: true, getData: newUser });
    } catch (e) {
      res.status(500).json({
        success: false,
        message: "Internal Server Error",
      });
    }
  }
);

export default myRouter;
