
import myExpress from "express";
const myRouter = myExpress.Router();

import myUser from "../myschema/UserSchema.js";
import verifyToken from "../middleware/verifyToken.js";
import mongoose from "mongoose";

myRouter.put("/:reqID4Update", verifyToken, async (req, res) => {
  try {
    const updateID = req.params.reqID4Update;
    const { regName } = req.body;

    if (!mongoose.Types.ObjectId.isValid(updateID)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID"
      });
    }

    if (!regName || !regName.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name is required"
      });
    }

    const updatedUser = await myUser.findOneAndUpdate(
      {
        _id: updateID,
        regEmail: req.user.email
      },
      {
        $set: { regName: regName.trim() }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found or not authorized"
      });
    }

    return res.json({
      success: true,
      message: "User updated successfully",
      updatedData: {
        _id: updatedUser._id,
        regName: updatedUser.regName,
        regEmail: updatedUser.regEmail
      }
    });

  } catch (error) {
    console.error("Update user error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while updating user"
    });
  }
});

export default myRouter;
