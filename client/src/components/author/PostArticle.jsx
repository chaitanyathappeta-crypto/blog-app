import { useForm } from "react-hook-form";
import { useContext, useState } from "react";
import { userContextObj } from "../../contexts/AuthorContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function PostArticle() {
  let {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  let { currentUser } = useContext(userContextObj);
  let [err, setErr] = useState("");
  let navigate = useNavigate();

  // console.log(author);
  const postNewArticle = async (article) => {
    let authorData = {
      name: currentUser.firstName,
      email: currentUser.email,
      profileImageUrl: currentUser.profileImageUrl,
    };
    article.authorData = authorData;
    let currentDate = new Date();
    article.dateOfCreation =
      currentDate.getDate() +
      "-" +
      currentDate.getMonth() +
      "-" +
      currentDate.getFullYear() +
      " " +
      currentDate.toLocaleTimeString("en-US", { hour12: true });
    article.dateOfModification =
      currentDate.getDate() +
      "-" +
      currentDate.getMonth() +
      "-" +
      currentDate.getFullYear() +
      " " +
      currentDate.toLocaleTimeString("en-US", { hour12: true });
    article.articleId = Date.now();
    article.comments = [];
    article.isArticleActive = true;

    console.log(article);
    let res = await axios.post(
      "http://localhost:4000/author-api/article",
      article
    );
    console.log(res);
    if (res.status === 201) {
      navigate(`/author-profile/${currentUser.email}/articles`);
    } else {
      setErr(res.data.message);
    }
  };

  //<p style="white-space: pre-line">multi-line text</p>
  return (
    <div className="container ">
      <div className="row justify-content-center mt-5">
        <div className="col-lg-8 col-md-8 col-sm-10">
          <div className="card shadow">
            <div className="card-title text-center border-bottom">
              <h2 className="p-3 " style={{ color: "goldenrod" }}>
                Write an Article
              </h2>
            </div>
            <div className="card-body bg-light">
              {/* {err.length!==0&&<p className='text-danger fs-5'>{err}</p>} */}
              <form onSubmit={handleSubmit(postNewArticle)}>
                <div className="mb-4">
                  <label htmlFor="title" className="form-label">
                    Title
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="title"
                    {...register("title", { required: true })}
                  />
                  {/* title validation err msg */}
                  {errors.title?.type === "required" && (
                    <p className="text-danger">Title is required</p>
                  )}
                </div>

                <div className="mb-4">
                  <label htmlFor="category" className="form-label">
                    Select a category
                  </label>
                  <select
                    {...register("category", { required: true })}
                    id="category"
                    className="form-select"
                    defaultValue=""
                  >
                    <option value="" disabled>--categories--</option>
                    <option value="programming">Programming</option>
                    <option value="AI&ML">AI&ML</option>
                    <option value="database">Database</option>
                  </select>
                  {/* title validation err msg */}
                  {errors.category?.type === "required" && (
                    <p className="text-danger">Plz select a category</p>
                  )}
                </div>
                <div className="mb-4">
                  <label htmlFor="content" className="form-label">
                    Content
                  </label>
                  <textarea
                    {...register("content",{required:true})}
                    className="form-control"
                    id="content"
                    rows="10"
                  ></textarea>
                   {/* title validation err msg */}
                   {errors.content?.type === "required" && (
                    <p className="text-danger">Plz write content</p>
                  )}
                </div>

                <div className="text-end">
                  <button type="submit" className="add-article-btn">
                    Post
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PostArticle;
