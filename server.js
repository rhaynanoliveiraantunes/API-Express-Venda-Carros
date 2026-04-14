import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Car from "./car.js";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

const connectDB = async () => {

    try {

        await mongoose.connect(process.env.MONGO_URI);
        console.log("conectado com o MONGODB")

    } catch (error) {
        console.log("Erro:", error);
    }

}

connectDB();

app.post("/car", async (req, res) => {
    try {

        const newCar = await Car.create(req.body);
        res.json(newCar);
    } catch (error) {
        res.json({ error: error.message });

    }
})

app.get("/car", async (req, res) => {

    try {

        const list = await Car.find();
        res.json(list)

    } catch (error) {

        res.json({ error: error.message })

    }

})


app.get("/car/:id", async (req, res) => {

    try {

        const list = await Car.findById(req.params.id);
        res.json(list)

    } catch (error) {

        res.json({ error: error.message })

    }
})



app.put("/car/:id", async (req, res))

app.listen(PORT, () =>
    console.log("O servidor está rodando na porta: ", PORT)
);
