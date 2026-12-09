
import express from "express";
import cors from "cors";
import connectToMongo from "./db.js";

import all_user from "./myFiles/all-user.js";
import add_user from "./myFiles/add-user.js";
import register_user from "./myFiles/register-user.js";
import get_profile from "./myFiles/get-profile.js";
import delete_user from "./myFiles/delete-user.js";
import update_user from "./myFiles/update-user.js";

const app = express();
const port = 5000;

connectToMongo();

app.use(cors());
app.use(express.json());

app.use("/user", all_user);
app.use("/user", add_user);
app.use("/user/register-user", register_user);
app.use("/user/get-profile", get_profile);
app.use("/user/delete-user", delete_user);
app.use("/user/update-user", update_user);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
