const mongo =  require('mongoose')

const Schema = mongo.Schema;

const Avion = new Schema({
    name: String,
    marque: String,
    capacite: Number,
    categorie: String
})

module.exports = mongo.model('avion', Avion);