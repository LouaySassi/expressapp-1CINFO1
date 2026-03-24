const Avion = require('../models/avion');

const findAll = async(req, res) => {
    const avions = await Avion.find();
    res.json(avions);
}

async function findById(req, res) {
    const avion = await Avion.findById(req.params.id);
    res.json(avion);
}

async function add(req, res) {
    let newAvion = req.body;
    newAvion.jdate = new Date()
    //avionDB
    console.log(newAvion);
    const avionDB = await new Avion(newAvion).save();
    res.json(avionDB);
}
/*
async function update(req, res) {
    
    let avion = await Avion.findById(req.params.id);
    //Object.assign(avion, req.body);
    console.log(avion);
    console.log(req.body);

    avion.name= req.body.name;
    avion.position= req.body.position;
    avion.playNum= req.body.playNum;
    avion.jdate = new Date()
    const updatedAvion = await avion.save();
    res.json(updatedAvion);
}*/

const update = async (req, res) => {
    const avion = await Avion.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(avion);
}

async function deleteById(req, res) {
    const avion = await Avion.findByIdAndDelete(req.params.id);
    res.json(avion);
}

module.exports = {
    findAll,
    findById,
    add,
    update,
    deleteById
};