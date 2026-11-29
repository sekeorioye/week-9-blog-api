const express = require("express");

const {create_Article, update_Article} = require("../middlewares/validator");

const { 
    postArticle,
    getAllArticles, 
    getArticle, 
    updateArticle, 
    deleteArticle
 } = require("../controllers/article.controllers");


const router = express.Router()

router.post("/articles", create_Article, postArticle);
router.get("/articles", getAllArticles);
router.get("/articles/:id", getArticle);
router.put("/articles/:id", update_Article, updateArticle);
router.delete("/articles/:id", deleteArticle);

module.exports = router;