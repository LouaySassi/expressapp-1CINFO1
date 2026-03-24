const yup = require('yup');

const validate = async (req, res, next) => {
 try {
    let schema = yup.object().shape({
    nom_client: yup.string().required(),
    numero_serie: yup.string().min(3).required(),
    panne: yup.string().required(),
    prix: yup.number().positive().required(),
    });
    await schema.validate(req.body);
    next();
 } catch (error) {
    res.status(400).json({ error: error.errors });
 }
}

module.exports = validate;