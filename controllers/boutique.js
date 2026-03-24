var express = require('express');
var router = express.Router();

/* GET boutiques listing. */

const { findAll, findById, add, update, deleteById } = require('../services/boutiquesService');
const validate = require('../middlewares/validateBoutique');
// localhost:3000/boutiques/
router.get('/', findAll);
// localhost:3000/boutiques/1
router.get('/:id', findById);
// localhost:3000/boutiques/
router.post('/', validate, add);
// localhost:3000/boutiques/1
router.put('/:id', update);
// localhost:3000/boutiques/1
router.delete('/:id', deleteById);
module.exports = router;
