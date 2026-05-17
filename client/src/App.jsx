import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import "./App.css";
import RootLayout from "./components/RootLayout";
import Home from "./components/Home";
import Signin from "./components/Signin";
import Signup from "./components/Signup";
import AuthorProfile from "./components/author/AuthorProfile";
import AuthorArticles from "./components/author/AuthorArticles";
import PostArticle from "./components/author/PostArticle";
import ArticleById from "./components/author/ArticleById";
import UserProfile from "./components/user/UserProfile";
import AllArticles from "./components/author/AllArticles";

function App() {
 

  return(
    <h1>App</h1>

  ) ;
}

export default App;
