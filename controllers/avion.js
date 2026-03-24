var express = require('express');
var router = express.Router();

/* GET avions listing. */

const { findAll, findById, add, update, deleteById } = require('../services/avionsService');
const validate = require('../middlewares/validateJoueur');
// localhost:3000/avions/
router.get('/', findAll);
// localhost:3000/avions/1
router.get('/:id', findById);
// localhost:3000/avions/
router.post('/', validate, add);
// localhost:3000/avions/1
router.put('/:id', update);
// localhost:3000/avions/1
router.delete('/:id', deleteById);
module.exports = router;
