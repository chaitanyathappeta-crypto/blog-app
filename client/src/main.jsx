import "bootstrap/dist/css/bootstrap.min.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import AuthorContext from "./contexts/AuthorContext.jsx";

import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import RootLayout from "./components/RootLayout.jsx";
import Home from "./components/Home.jsx";
import Signin from "./components/Signin.jsx";
import Signup from "./components/Signup.jsx";
import AllArticles from "./components/author/AllArticles.jsx";
import ArticleById from "./components/author/ArticleById.jsx";
import AuthorProfile from "./components/author/AuthorProfile.jsx";
import AuthorArticles from "./components/author/AuthorArticles.jsx";
import PostArticle from "./components/author/PostArticle.jsx";
import UserProfile from './components/user/UserProfile.jsx'

const router = createBrowserRouter([
  {
    path: "",
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "signin",
        element: <Signin />,
      },
      {
        path: "signup",
        element: <Signup />,
      },
      {
        path: "user-profile/:email",
        element: <UserProfile />,
        children: [
          {
            path: "all-articles",
            element: <AllArticles />,
          },
          {
            path: ":artilceId",
            element: <ArticleById />,
          },
          {
            path: "",
            element: <Navigate to="all-articles" />,
          },
        ],
      },
      {
        path: "author-profile/:email",
        element: <AuthorProfile />,
        children: [
          {
            path: "articles",
            element: <AuthorArticles />,
          },
          {
            path: ":artilceId",
            element: <ArticleById />,
          },
          {
            path: "article",
            element: <PostArticle />,
          },
          {
            path: "",
            element: <Navigate to="articles" />,
          },
        ],
      },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthorContext>
      <RouterProvider router={router} />
    </AuthorContext>
  </StrictMode>
);
