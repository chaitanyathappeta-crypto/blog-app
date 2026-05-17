const exp = require("express");
const authorApp = exp.Router();
const expressAsyncHandler = require("express-async-handler");
const Author = require("../models/AuthorModel");
const ArticleModel = require("../models/ArticleModel");
const { createUserOrAuthorProfile } = require("./createAuthorUserProfile");
const { clerkMiddleware } = require("@clerk/express");
const { requireAuth } = require("@clerk/express");

//require('dotenv').config()
authorApp.use(exp.json());

const legacy = (req, res, next) => {
    console.log(req.auth)
  if (!req.auth) {
    return next(new Error("Unauthenticated"));
  }
  next();
};

//create author
authorApp.post("/user", requireAuth(), expressAsyncHandler(createUserOrAuthorProfile));

//read author profile
authorApp.get(
  "/user/:name",
  expressAsyncHandler(async (req, res) => {})
);

//post new article
authorApp.post(
  "/article",
  expressAsyncHandler(async (req, res) => {
    //get new article
    const newArticle = req.body;
    //create Atricle dpcument
    let newArticleDoc = new ArticleModel(newArticle);
    console.log(newArticleDoc);

    //save
    await newArticleDoc.save();
    //send res
    res.status(201).send({ message: "New article created" });
  })
);

//read articles by author email
authorApp.get(
  "/articles/:email",
  requireAuth(),
  expressAsyncHandler(async (req, res) => {
    //get email from req url
    const emailOfUrl = req.params.email;
    console.log(emailOfUrl);
    //find articles by authors email
    const articlesListOfAuthor = await ArticleModel.find({
      "authorData.email": emailOfUrl,
    });
   // console.log(articlesListOfAuthor);

    //send res
    res
      .status(200)
      .send({ message: "articles of author", payload: articlesListOfAuthor });
  })
);

//update article
authorApp.put(
  "/article",
  expressAsyncHandler(async (req, res) => {
    let modifiedArticle = req.body;
    //  console.log("mod art",modifiedArticle)
    let dbRes = await ArticleModel.findByIdAndUpdate(
      modifiedArticle._id,
      { ...modifiedArticle },
      { returnOriginal: false }
    );
    console.log("dbres", dbRes);
    res.send({ message: "article modified", payload: dbRes });
  })
);

//delete article(soft delete)
authorApp.put(
  "/article/:articleId",
  expressAsyncHandler(async (req, res) => {
    let modifiedArticle = req.body;
    console.log(modifiedArticle);
    // if(modifiedArticle.isArticleActive===true){

    // }else{

    // }
    let updatedDocFromDb = await ArticleModel.findByIdAndUpdate(
      modifiedArticle._id,
      { ...modifiedArticle },
      { returnOriginal: false }
    );
    res.send({ message: "article deleted", payload: updatedDocFromDb });
  })
);
//export
module.exports = authorApp;
