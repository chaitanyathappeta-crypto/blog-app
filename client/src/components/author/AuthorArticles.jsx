import React, { useContext, useState, useEffect } from "react";
import { userContextObj } from "../../contexts/AuthorContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { BsArrowRightCircle } from "react-icons/bs";
import { FcClock } from "react-icons/fc";
import { useAuth } from "@clerk/clerk-react";

function AuthorArticles() {
  let { currentUser } = useContext(userContextObj);
  let navigate = useNavigate();
  let [err, setErr] = useState("");
  const [loading,setLoading]=useState(false)
  const { getToken } = useAuth();
  //navigate to Article page
  const gotoArticleView = (articleObj) => {
    navigate(`../${articleObj.articleId}`, { state: articleObj });
    //navigate({relative:`articles/${articleObj.articleId}`})
  };

  let [articles, setArticles] = useState([]);

  const getAllArticlesOfAllAuthors = async () => {
    let token = await getToken();
    console.log("email is ", currentUser.email);
    console.log("current user is ", currentUser);
    setLoading(true)
    let res = await axios.get(
      `http://localhost:4000/author-api/articles/${currentUser.email}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    console.log(res);
    if (res.data.message === "articles of author") {
      setArticles(res.data.payload);
      setLoading(false)
    } else {
      console.log(res);
      setErr(res.data.message);
      setLoading(false)
    }
  };
  useEffect(() => {
    getAllArticlesOfAllAuthors();
  }, [currentUser.email]); //this can deal with page refresh

  //console.log(author,articles)
  return (
    <div>
      <div>
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4 mt-5">
          {err.length !== 0 && <p className="text-danger">{err}</p>}
          {
            loading===true&&<div className="  d-flex justify-content-center">
              <span className="spinner-border text-warning"></span>
            </div>
          }
          {loading===false&&articles.length === 0 && (
            <p className="text-danger">No articles yet</p>
          )}
          {err.length == 0 &&loading===false&&
            articles.map((article) => (
              <div className="col" key={article.articleId}>
                <div className="card h-100">
                  <div className="card-body">
                    <h5 className="card-title heading">{article.title}</h5>
                    <p className="card-text">
                      {article.content.substring(0, 80) + "...."}
                    </p>
                    <button
                      className="custom-btn btn-4"
                      onClick={() => gotoArticleView(article)}
                    >
                      <span>
                        Read More <BsArrowRightCircle />
                      </span>
                    </button>
                  </div>
                  <div className="card-footer">
                    <small className="text-body-secondary">
                      <FcClock className="fs-4 me-2" />
                      Last updated on {article.dateOfModification}
                    </small>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

export default AuthorArticles;
