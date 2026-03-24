const mongo =  require('mongoose')

const Schema = mongo.Schema;

const Boutique = new Schema({
    name: String,
    adresse: String,
    bdate: Date,
    numEmployee: Number,
})

module.exports = mongo.model('boutique', Boutique);