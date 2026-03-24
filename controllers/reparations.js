var express = require('express');
var router = express.Router();

/* GET reparations listing. */

const { findAll, findById, findByNomClient, findByNumSerie, stats, add, update, deleteById } = require('../services/reparationsService.js');
const validate = require('../middlewares/validateReparations');
// localhost:3000/reparations/
router.get('/', findAll);

router.get('/room', (req, res) => {
    res.render('page');
});

router.get('/search/:nom', findByNomClient);

router.get('/ordinateur/:serie', findByNumSerie);

router.get('/stats/', stats);

// localhost:3000/reparations/1
router.get('/:id', findById);

router.post('/', validate, add);
// localhost:3000/reparations/1
router.put('/:id', update);
// localhost:3000/reparations/1
router.delete('/:id', deleteById);
module.exports = router;

