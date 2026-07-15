const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://neeha:neeha123@ac-8g72doc-shard-00-00.pg0x2ra.mongodb.net:27017,ac-8g72doc-shard-00-01.pg0x2ra.mongodb.net:27017,ac-8g72doc-shard-00-02.pg0x2ra.mongodb.net:27017/hackdb?ssl=true&replicaSet=atlas-2j5jph-shard-0&authSource=admin&appName=Cluster0")
.then(() => {
    console.log("Mongodb connected");
})
.catch((error) => {
    console.log(error);
});

const Pet = mongoose.model("Pet Boarding", new mongoose.Schema(
    {
        bookingid: String,
        petname: String,
        pettype: String,
        breed: String,
        age: String,
        weight: String,
        vaccinationstatus: String,
        ownername: String,
        ownerphone: String,
        owneremail: String,
        checkindate: String,
        checkoutdate: String,
        kennelnumber: String
    }
));

app.post("/add-pet", async (req, res) => {
    await Pet.create(req.body);
    res.json({ "status": "success" });
});

app.post("/view-pet", async (req, res) => {
    const pets = await Pet.find();
    res.json(pets);
});

app.listen(3000, () => {
    console.log("server started");
});
