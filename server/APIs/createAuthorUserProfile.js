//const Author = require("../models/AuthorModel");
const UserType = require("../models/UserTypeModel");

const createUserOrAuthorProfile = async (req, res) => {
  console.log(req.auth)
  let newAuthorOrUser = req.body;
  console.log("new user is ", newAuthorOrUser);
  //new logic
  const userOrAuthorInDB = await UserType.findOne({ email: newAuthorOrUser.email });
  console.log("User or Author in db", userOrAuthorInDB)

  if (userOrAuthorInDB !== null) {



    if (userOrAuthorInDB.role === newAuthorOrUser.role) {
      res.status(200).send({ message:userOrAuthorInDB.role , payload: userOrAuthorInDB });
    } else {
      res.status(200).send({ message: "Invalid role" });
    }
  } else {
    let userDoc = new UserType(newAuthorOrUser);
    let doc = await userDoc.save();
    console.log("new user after create :",doc)
    res.status(201).send({ message: doc.role, payload: doc });
  }

};

// const createUserProfile = async (req, res) => {
//   let newUser = req.body;
//   //console.log("new user is ", newUser);
//   //new logic
//   const userInDB = await User.findOne({ email: newUser.email });
//   // console.log("auuthorin db",authorInDB)
//   if (userInDB !== null) {
//     if (userInDB.role === newUser.role) {
//       res.status(200).send({ message: "user", payload: userInDB });
//     } else {
//       res.status(200).send({ message: "Invalid role" });
//     }
//   } else {
//     let userDoc = new User(newUser);
//     let doc = await userDoc.save();
//     res.status(201).send({ message: "user", payload: doc });
//   }

// };

module.exports = { 
  createUserOrAuthorProfile, 
  //  createAuthorProfile
 };
