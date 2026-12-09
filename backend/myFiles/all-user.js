
import myExpress from "express";
const myRouter = myExpress.Router();

import myUser from "../myschema/UserSchema.js";

myRouter.get("/all-user/", async (req, res) => {
  let mySuccess = false;

  try {
    const getUser = await myUser.find({
      status: "Teacher"
    });

    mySuccess = true;
    res.json({ getData: getUser, success: mySuccess });
  } catch (e) {
    res.status(500).send({
      success: mySuccess,
      message: "Internal Server Error",
    });
  }
});

export default myRouter;
