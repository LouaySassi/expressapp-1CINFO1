const Reparations = require('../models/reparations');

const findAll = async(req, res) => {
    const reparations = await Reparations.find();
    res.json(reparations);
}

const stats = async(req, res) => {
    const reparations = await Reparations.find();
    const nbtotal = reparations.length;
    const max = await Reparations.findOne().sort({ prix: -1 });
    res.json({ nbtotal, max });
}

async function findById(req, res) {
    const reparations = await Reparations.findById(req.params.id);
    res.json(reparations);
}

async function findByNomClient(req, res) {
    const reparations = await Reparations.find({ nom_client: req.params.nom });
    res.json(reparations);
}

async function findByNumSerie(req, res) {
    const reparations = await Reparations.find({ numero_serie: req.params.serie });
    res.json(reparations);
}

async function add(req, res) {
    let newReparations = req.body;
    newReparations.date_reparation = new Date();
    newReparations.statut = "en cours";
    console.log(newReparations);
    const reparationsDB = await new Reparations(newReparations).save();
    res.json(reparationsDB);
}

const update = async (req, res) => {
    const reparations = await Reparations.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(reparations);
}

async function deleteById(req, res) {
    const reparations = await Reparations.findByIdAndDelete(req.params.id);
    res.json(reparations);
}

module.exports = {
    findAll,
    findById,
    findByNomClient,
    findByNumSerie,
    stats,
    add,
    update,
    deleteById
};