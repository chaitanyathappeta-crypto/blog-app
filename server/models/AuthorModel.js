const mongoose = require("mongoose");

//userComment schema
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

//articleSchema
// const articleSchema = new mongoose.Schema({
//   title: {
//     type: String,
//     required: true,
//   },
//   category: {
//     type: String,
//     required: true,
//   },
//   content: {
//     type: String,
//     required: true,
//   },
//   dateOfCreation: {
//     type: Date,
//     required: true,
//   },
//   dateOfDate: {
//     type: Date,
//     required: true,
//   },
//   userComments: [userCommentSchema],
// },{"strict":"throw"});

//author schema
const authorSchema = new mongoose.Schema({
  role:{
    type:String,
    required:true,
    default:"author"
  },
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  profileImageUrl: {
    type: String,
  }
 
},{"strict":"throw"});


//create Author model
const Author=mongoose.model('author',authorSchema)

//export
module.exports=Author;
