const mongoose = require("mongoose");

//userComment schema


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
const userSchema = new mongoose.Schema({
  role:{
    type:String,
    required:true,
    default:"user"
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
  },
  isActive:{
    type:Boolean,
    default:true
  }
 
},{"strict":"throw"});


//create Author model
const User=mongoose.model('user',userSchema)

//export
module.exports=User;
