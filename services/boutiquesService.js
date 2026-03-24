const Boutique = require('../models/Boutique');

const findAll = async(req, res) => {
    const boutiques = await Boutique.find();
    res.json(boutiques);
}

async function findById(req, res) {
    const boutique = await Boutique.findById(req.params.id);
    res.json(boutique);
}

async function add(req, res) {
    let newBoutique = req.body;
    newBoutique.bdate = new Date()
    newBoutique.numEmployee = Number(newBoutique.numEmployee);
    console.log(newBoutique);
    const boutiqueDB = await new Boutique(newBoutique).save();
    res.json(boutiqueDB);
}


const update = async (req, res) => {
    const boutique = await Boutique.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(boutique);
}

async function deleteById(req, res) {
    const boutique = await Boutique.findByIdAndDelete(req.params.id);
    res.json(boutique);
}

module.exports = {
    findAll,
    findById,
    add,
    update,
    deleteById
};