const mongo =  require('mongoose')

const Schema = mongo.Schema;

const Reparations = new Schema({
    nom_client: String,
    numero_serie: String,
    panne: String,
    prix: Number,
    date_reparation: Date,
    statut: {
        type: String,
        enum: ['en cours', 'terminé', 'annulé']
    }
})

module.exports = mongo.model('reparations', Reparations);