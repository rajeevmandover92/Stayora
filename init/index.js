require("dotenv").config({ path: "../.env" });

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
const User = require("../models/user.js");

const MONGO_URL = process.env.ATLASDB_URL;

const sampleData = initData.data.map((obj) => ({
  ...obj,
  owner: "6b0d95eeb44aa3a9808d0249",
}));

const initDB = async () => {
  const ownerId = "6b0d95eeb44aa3a9808d0249";

  const owner = await User.findById(ownerId);

  if (!owner) {
    throw new Error("Owner not found. No data was deleted.");
  }

  await Review.deleteMany({});
  await Listing.deleteMany({});

  await Listing.insertMany(sampleData);

  console.log("data was initialized");
};

async function main() {
  await mongoose.connect(MONGO_URL);
  console.log("Connected to MongoDB Atlas");

  await initDB();
}

main()
  .catch((err) => {
    console.error(err);
  })
  .finally(async () => {
    await mongoose.connection.close();
  });