const yup = require('yup');

const validate = async (req, res, next) => {
 try {
    let schema = yup.object().shape({
    name: yup.string().min(2).required(),
    numEmployee: yup.number().positive().min(5).required(),
    adresse: yup.string().min(10).required()
    });
    await schema.validate(req.body);
    next();
 } catch (error) {
    res.status(400).json({ error: error.errors });
 }
}

module.exports = validate;