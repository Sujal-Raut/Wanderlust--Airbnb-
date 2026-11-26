const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
require("dotenv").config();
const mongoURL = process.env.MONGO_URL;
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

main()
  .then(() => {
    console.log("connected to db");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(mongoURL);
}

const initDB = async () => {
  await Listing.deleteMany({});

  const updatedData = await Promise.all(
    initData.data.map(async (obj) => {
      let response = await geocodingClient
        .forwardGeocode({
          query: obj.location,
          limit: 1,
        })
        .send();

      return {
        ...obj,
        owner: "6a10448039e7fe4765dfc587",
        geometry: response.body.features[0].geometry,
      };
    }),
  );

  await Listing.insertMany(updatedData);

  console.log("Data was initialized");
};

initDB();

