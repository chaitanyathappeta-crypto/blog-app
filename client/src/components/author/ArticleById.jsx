//import "./Article.css";
import { useLocation } from "react-router-dom";
import { Fragment, useContext, useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import axios from "axios";
import { FcClock } from "react-icons/fc";
import { CiEdit } from "react-icons/ci";
import { MdDelete, MdDeleteOutline } from "react-icons/md";
import { FcCalendar } from "react-icons/fc";
import { FcComments } from "react-icons/fc";
import { FcPortraitMode } from "react-icons/fc";
import { BiCommentAdd } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
import { MdRestore } from "react-icons/md";
import { userContextObj } from "../../contexts/AuthorContext";
import { FaEdit } from "react-icons/fa";

function ArticleById() {
  const { state } = useLocation();
  let { currentUser } = useContext(userContextObj);
  //  console.log("state", state);
  let { register, handleSubmit } = useForm();
  let [commentStatus, setCommentStatus] = useState("");
  let [editArticleStatus, setEditArticleStatus] = useState(false);

  let [currentArticle, setCurrentArticle] = useState(state);
  let navigate = useNavigate();

  //enable edit article
  const enableEdit = () => {
    setEditArticleStatus(true);
  };

  const onSave = async (modifiedArticle) => {
         
    let modifiedArticleWithChanges = { ...state, ...modifiedArticle };
    let currentDate = new Date();
    modifiedArticleWithChanges.dateOfModification =
      currentDate.getDate() +
      "-" +
      currentDate.getMonth() +
      "-" +
      currentDate.getFullYear() +
      " " +
      currentDate.toLocaleTimeString("en-US", { hour12: true });
    //   delete modifiedArticleWithChanges._id;
        console.log(modifiedArticleWithChanges);
    let res = await axios.put(
      "http://localhost:4000/author-api/article",
      modifiedArticleWithChanges
    );
    //     // console.log("res", res);
    if (res.data.message === "article modified") {
      setEditArticleStatus((editArticleStatus) => !editArticleStatus);
      navigate(`/author-profile/articles/${state.articleId}`, {
        state: res.data.payload,
      });
    }
  };

  //convert ISO date to UTC data
  function ISOtoUTC(iso) {
    //     let date = new Date(iso).getUTCDate();
    //     let day = new Date(iso).getUTCDay();
    //     let year = new Date(iso).getUTCFullYear();
    //     return `${date}/${day}/${year}`;
  }

  const addCommentByUser = async (commentObj) => {
    commentObj.nameOfUser = currentUser.firstName;
    console.log(commentObj);
    let res = await axios.put(
      `http://localhost:4000/user-api/comment/${state.articleId}`,
      commentObj
    );
    if (res.data.message === "comment added") {
      setCommentStatus(res.data.message);
    }
  };

  const deleteArticle = async () => {
    //     let artWithoutID = { ...currentArticle };
    //     delete artWithoutID._id;
    //     console.log(artWithoutID);
    currentArticle.isArticleActive = false;
    let res = await axios.put(
      `http://localhost:4000/author-api/article/${state.articleId}`,
      currentArticle
    );
    //   console.log("res from delete article", res);
    setCurrentArticle({ ...currentArticle, ...res.data.payload });
  };
  const restoreArticle = async () => {
    //     let artWithoutID = { ...currentArticle };
    currentArticle.isArticleActive = true;
    let res = await axios.put(
      `http://localhost:4000/author-api/article/${state.articleId}`,
      currentArticle
    );
    console.log("res from restore article", res);
    setCurrentArticle({ ...currentArticle, ...res.data.payload });
  };

  return (
    <div>
      {/* edit form */}
      {editArticleStatus === true ? (
        <form onSubmit={handleSubmit(onSave)}>
          <div className="mb-4">
            <label htmlFor="title" className="form-label">
              Title
            </label>
            <input
              type="text"
              className="form-control"
              id="title"
              defaultValue={state.title}
              {...register("title")}
            />
          </div>

          <div className="mb-4">
            <label htmlFor="category" className="form-label">
              Select a category
            </label>
            <select
              {...register("category")}
              id="category"
              className="form-select"
              defaultValue={state.category}
            >
              <option value="programming">Programming</option>
              <option value="AI&ML">AI&ML</option>
              <option value="database">Database</option>
            </select>
          </div>
          <div className="mb-4">
            <label htmlFor="content" className="form-label">
              Content
            </label>
            <textarea
              {...register("content")}
              className="form-control"
              id="content"
              rows="10"
              defaultValue={state.content}
            ></textarea>
          </div>

          <div className="text-end">
            <button type="submit" className="btn btn-success">
              Save
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="d-flex justify-content-between">
            <div className="mb-5 author-block w-100 px-4 py-2 rounded-2 d-flex justify-content-between align-items-center">
              <div>
                <p className="display-3 me-4">{state.title}</p>
                <span className="py-3">
                  <small className=" text-secondary me-4">
                    <FcCalendar className="fs-4" />
                    Created on:{state.dateOfCreation}
                  </small>
                  <small className=" text-secondary">
                    <FcClock className="fs-4" />
                    Modified on: {state.dateOfModification}
                  </small>
                </span>
              </div>
              <div className="author-details text-center">
                <img
                  src={state.authorData?.profileImageUrl}
                  width="60px"
                  className="rounded-circle"
                  alt=""
                />
                <p>{state.authorData?.name}</p>
              </div>
            </div>
            <div>
              {currentUser.role === "author" && (
                <div className="d-flex ms-3">
                  <button className="me-2 btn btn-light " onClick={enableEdit}>
                    <FaEdit className="text-warning fs-4" />
                  </button>
                  {currentArticle.isArticleActive === true ? (
                    <button
                      className="me-2 btn btn-light"
                      onClick={deleteArticle}
                    >
                      <MdDelete className="text-danger fs-4" />
                    </button>
                  ) : (
                    <button
                      className="me-2 btn btn-info "
                      onClick={restoreArticle}
                    >
                      <MdRestore className="text-white fs-2" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
          <p
            className="lead mt-3 article-content"
            style={{ whiteSpace: "pre-line" }}
          >
            {state.content}
          </p>
          {/* user comments */}
          <div>
            <div className="comments my-4">
              {state.comments.length === 0 ? (
                <p className="display-3">No comments yet...</p>
              ) : (
                state.comments.map((commentObj, ind) => {
                  return (
                    <div key={ind} className="comments p-3">
                      <p className="user-name">
                        <FcPortraitMode className="fs-2 me-2" />
                        {commentObj.nameOfUser}
                      </p>

                      <p className="comment">
                        <FcComments className="me-2" />
                        {commentObj.comment}
                      </p>
                    </div>
                  );
                })
              )}
            </div>

            <h2>{commentStatus}</h2>
            {/* write comment by user */}
            {currentUser.role === "user" && (
              <form onSubmit={handleSubmit(addCommentByUser)}>
                <input
                  type="text"
                  {...register("comment")}
                  className="form-control mb-4 "
                  placeholder="Write comment here...."
                />
                <button type="submit" className="btn btn-success">
                  Add a Comment <BiCommentAdd className="fs-3" />
                </button>
              </form>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default ArticleById;
