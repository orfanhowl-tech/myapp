
import myMongoose from "mongoose";

const mongoURL = "mongodb://127.0.0.1:27017/myDBTest";

const connectToMongo = async () => {
  try {
    await myMongoose.connect(mongoURL);
    console.log("Connected to MongoDB");
  } catch (e) {
    console.error("Error connecting to MongoDB:", e.message);
  }
};

export default connectToMongo;
