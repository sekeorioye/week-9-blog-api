const Joi = require('joi');

const create_Article= (req, res, next) => {
    const articleSchema = Joi.object(
        {
                title: Joi.string().min(5).required(),
                content: Joi.string().min(20).required(),
                tag: Joi.string().default(req.body.title),
                author: Joi.string().default("Guest")
            }
        );
        const { error, value } = articleSchema.validate(req.body);
     if(error){
            return res.status(400).json('Please add title, content, and tag' + error.details[0].message);
        }
        req.body = value;
    next();
};

const update_Article = (req, res, next) => {
   const articleSchema = Joi.object(
        {
            title: Joi.string().min(5).optional(),
            content: Joi.string().min(20).optional(),
            tag: Joi.string().optional(),            
            author: Joi.string().optional()
        }
    );
    
    const {error, value} = articleSchema.validate(req.body);

    if (error){
        return res.status(400).json('Please edit title, content, or tag')
    }
  
    next();
};

module.exports = { create_Article, update_Article };