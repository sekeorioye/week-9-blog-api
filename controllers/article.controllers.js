const Joi = require("joi");
const Article = require("../models/article-model");
const { create_Article, update_Article} = require("../middlewares/validator");

const postArticle = async (req, res, next) => {
     const article = new Article(req.body);
     await article.save();
    try {
       
        res.status(201)
        .json(
            {
                message: "Article created successfully",
                article
            }
        );

    }
    catch (error) {
        next(error)
    }
};


const getAllArticles = async (req, res) => {

    
   
    try {
        const { limit, page} = req.query;
    
        const skip = (page - 1) * limit;

        const articles = await Article.find({})
        .sort({createdAt: -1})
        .limit(limit)
        .skip(skip)
        ;
        res.status(200)
        .json(
            {
                message: "Articles fetched successfully",
                articles
            }
        );
        if (!articles){
            return res.status(404).json({message: "No articles found"});
        }
    }
    catch (error) {
        next(error)
    }
};

const getArticle = async (req, res) => {
  
    try {
        const article = await Article.findById(req.params.id);
        res.status(200)
        .json(
            {
                message: "Article fetched successfully",
                article
            }
        );
    }
    catch (error) {
        next(error)
    }
};


const updateArticle = async (req, res) => {

    try {
        const article = await Article.findByIdAndUpdate(
            req.params.id, 
            {...req.body},
            
            { 
                returnDocument: 'after', // returns updated blog
                runValidators: true  //enables validation on updates
            }
        
        );
        res.status(200).json({ message: "Article updated successfully", article });
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
};


const deleteArticle = async (req, res) => {
   
    try {
       const article = await Article.findByIdAndDelete(req.params.id);
       if (!article) {
            return res.status(404).json({ message: "Article not found" });
        }
       res.status(200).json({ message: "Article deleted successfully", article });
    }
    catch (error) {
        res.status(400).json({ error: "Unable to delete article. Please try again later" });
    }
};



module.exports = {
    postArticle,
    getAllArticles,
    getArticle,
    updateArticle,
    deleteArticle
}
