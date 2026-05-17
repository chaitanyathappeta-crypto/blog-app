const mongoose = require("mongoose");

//author data schema
const authorDataSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    profileImageUrl: {
      type: String,
      required: true,
    },
  },
  { strict: "throw" }
);

//user comnt schema
const userCommentSchema = new mongoose.Schema({
  nameOfUser: {
    type: String,
    required: true,
  },
  comment: {
    type: String,
    required: true,
  },
},{"strict":"throw"});

//article schema
const articleSchema = new mongoose.Schema(
  {
    authorData: {
      type:authorDataSchema,
      required:true
    },
    articleId: {
      type: Number,
      required: true,
     
    },
    title: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    dateOfCreation: {
      type: String,
      required: true,
    },
    dateOfModification: {
      type: String,
      required: true,
    },
    comments:[userCommentSchema],
    isArticleActive:{
        type:Boolean,
        required:true
    }
  },
  { strict: "throw" }
);



//create Article model
const ArticleModel=mongoose.model('article',articleSchema)

//export
module.exports=ArticleModel;