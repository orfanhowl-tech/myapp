
import myExpress from "express";
const myRouter = myExpress.Router();

import verifyToken from "../middleware/verifyToken.js";
import myUser from "../myschema/UserSchema.js";

myRouter.get("/", verifyToken, async (req, res) => {
  try {
    const user_email = req.user.email;

    const user_get = await myUser.findOne({
      regEmail: user_email
    });

    if (!user_get) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const userData = {
      _id: user_get._id,
      regEmail: user_get.regEmail,
      regName: user_get.regName
    };

    res.json({
      message: "OK",
      user: req.user,
      userData: userData
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
});

export default myRouter;
