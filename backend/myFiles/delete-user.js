
import myExpress from "express";
const myRouter = myExpress.Router();

import myUser from "../myschema/UserSchema.js";
import verifyToken from "../middleware/verifyToken.js";
import mongoose from "mongoose";

myRouter.delete("/:reqID4Delete", verifyToken, async (req, res) => {
  try {
    const delID = req.params.reqID4Delete;

    if (!mongoose.Types.ObjectId.isValid(delID)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID"
      });
    }

    const deletedUser = await myUser.findOneAndDelete({
      _id: delID,
      regEmail: req.user.email
    });

    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found or not authorized"
      });
    }

    return res.json({
      success: true,
      message: "User deleted successfully"
    });

  } catch (error) {
    console.error("Delete user error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while deleting user"
    });
  }
});

export default myRouter;
