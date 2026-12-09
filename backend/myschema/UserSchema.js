
import UserMongoose from "mongoose";

const { Schema } = UserMongoose;

const UserSchema = new Schema({
    regEmail: {
        type: String,
        required: true
    },
    regName: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
});

const UserModel = UserMongoose.model(
    "mycollection_dbtest",
    UserSchema,
    "mycollection_dbtest"
);

export default UserModel;
