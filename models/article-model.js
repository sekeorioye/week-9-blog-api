const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema({
   title:{
    type: String,
    required: true,
    minLength: 5
   },

   content:{
    type: String,
    required: true,
    minLength: 20
   },

   tag:{
    type: String,
    default: function() {
        return this.title;
    }
   },

   author:{
    type: String,
    default: "Guest"
   }
});

articleSchema.index({ title: "text", tag: "text", content: "text" });

const Article = mongoose.model("Article", articleSchema);

module.exports = Article;
