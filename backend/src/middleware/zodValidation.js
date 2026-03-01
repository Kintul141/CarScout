const validationMiddleware = (schema) => (req, res, next) => {
        try{
            schema.parse(req.body);
            next();
        } catch (error) {
            res.status(400).json({
                success: false,
                message: 'Validation failed',
                error: error.message
            });
        }
}

module.exports = validationMiddleware;