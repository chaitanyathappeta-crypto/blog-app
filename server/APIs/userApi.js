const exp = require("express");
const {createUserOrAuthorProfile} = require("./createAuthorUserProfile");
const userApp = exp.Router();
const expressAsyncHandler = require("express-async-handler");
const ArticleModel = require("../models/ArticleModel");
userApp.use(exp.json());
//create user

userApp.post("/user", expressAsyncHandler(createUserOrAuthorProfile));

//read articles of all authors
userApp.get(
  "/articles",
  expressAsyncHandler(async (req, res) => {
    //find articles of all authors
    const listOfArticles = await ArticleModel.find({ isArticleActive: true });
    // console.log("listOfArticles",listOfArticles)
    //send res
    res.status(200).send({ message: "articles", payload: listOfArticles });
  })
);

//add comment
userApp.put(
  "/comment/:articleId",
  expressAsyncHandler(async (req, res) => {
    //get comment obj
    const commentObj = req.body;
    console.log(commentObj, req.params.articleId);
    // let art=await ArticleModel.findById(Number(req.params.articleId))
    // console.log(art)
    //add commentObj to comments array of article
    const articleWithComments = await ArticleModel.findOneAndUpdate(
      {articleId:req.params.articleId},
      { $push: { comments: commentObj } },
      { returnOriginal: false }
    );
    console.log(articleWithComments);
    //res
    res.send({ message: "comment added", payload: articleWithComments });
  })
);

module.exports = userApp;
