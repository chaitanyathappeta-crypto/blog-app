import { useUser, useAuth } from "@clerk/clerk-react";
import { useEffect, useContext, useState, Suspense } from "react";
import { useNavigate } from "react-router-dom";
import { userContextObj } from "../contexts/AuthorContext";
import HeaderImage from "./HeaderImage";
import axios from "axios";

function Home() {
  const { currentUser, setCurrentUser } = useContext(userContextObj);
  const { isSignedIn, user, isLoaded } = useUser();
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const { getToken } = useAuth();

  // console.log("current user in home", currentUser);

  useEffect(() => {
    if (isSignedIn === true) {
      setCurrentUser({
        ...currentUser,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.emailAddresses[0].emailAddress,
        profileImageUrl: user.imageUrl,
      });
    }
  }, [isLoaded]);

  //onselecting role
  const onSelectRole = (e) => {
    const selectedRole = e.target.value;
    getAuthorProfile(selectedRole);
  };

  const getAuthorProfile = async (role) => {
    //reset erro
    setError('');
    let token = await getToken();
    //console.log(token);
    currentUser.role = role;
    // console.log("role is  ",role)
    let res = null;
    // console.log("current user", currentUser);
    //let token = await getToken();
    try {
      if (role === "author") {
        //  console.log("posting author api",currentUser)
        res = await axios.post(
          `http://localhost:4000/author-api/user`,
          currentUser,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        console.log("res is in author role ", res);
        let { message, payload } = res.data;
        console.log(message, payload);
        if (message === "author") {
          setCurrentUser({ ...currentUser, ...payload });
          //store data in local storage
          localStorage.setItem('currentUser', JSON.stringify(payload))
        } else {
          setError(message);
        }
      }
      if (role === "user") {
        // console.log("posting user api",currentUser)
        res = await axios.post(
          `http://localhost:4000/user-api/user`,
          currentUser
        );

        console.log("res is in user role ", res);
        let { message, payload } = res.data;
        console.log(message, payload);
        if (message === "user") {
          setCurrentUser({ ...currentUser, ...payload });
          //store data in local storage
          localStorage.setItem('currentUser', JSON.stringify(payload))
        } else {
          setError(message);
        }
      }
    } catch (err) {
      // console.log(JSON.stringify(err));
      console.log("err is ", err);
      setError(err.message);
    }
  };


  console.log("error is ", error)
  useEffect(() => {
    if (currentUser?.role === "user" && error.length === 0) {
      navigate(`/user-profile/${currentUser.email}`);
    }
    if (currentUser?.role === "author" && error.length === 0) {
      navigate(`/author-profile/${currentUser.email}`);
    }
  }, [currentUser?.role]);
  // console.log(currentUser)

  return (
    <div>
      {isSignedIn === false && (
        <div className="text-center display-1">
          <HeaderImage />

          <div className="home-page-content container">
            <h1 className="display-2">Some heading</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque
              dolor accusantium minima ipsam officia ea, recusandae quo
              voluptatum tempore a, minus iure. Labore, incidunt voluptatibus?
              Exercitationem ipsum vitae quo deserunt recusandae autem provident
              natus amet, voluptas cum deleniti! Exercitationem doloremque,
              incidunt totam magnam eum inventore facere aperiam soluta
              consequuntur non quo est reprehenderit magni voluptates rerum
              blanditiis id, earum maiores nulla eos. Commodi totam, facere
              dolore delectus sit aperiam consectetur placeat ipsam quia beatae
              laborum natus impedit dolor! Consequuntur incidunt nihil a impedit
              dolorem possimus, voluptate nostrum fuga dolore explicabo quasi
              maiores. Voluptate numquam minima officia nisi impedit voluptates
              inventore.
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque
              dolor accusantium minima ipsam officia ea, recusandae quo
              voluptatum tempore a, minus iure. Labore, incidunt voluptatibus?
              Exercitationem ipsum vitae quo deserunt recusandae autem provident
              natus amet, voluptas cum deleniti! Exercitationem doloremque,
              incidunt totam magnam eum inventore facere aperiam soluta
              consequuntur non quo est reprehenderit magni voluptates rerum
              blanditiis id, earum maiores nulla eos. Commodi totam, facere
              dolore delectus sit aperiam consectetur placeat ipsam quia beatae
              laborum natus impedit dolor! Consequuntur incidunt nihil a impedit
              dolorem
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque
              dolor accusantium minima ipsam officia ea, recusandae quo
              voluptatum tempore a, minus iure. Labore, incidunt voluptatibus?
              Exercitationem ipsum vitae quo deserunt recusandae autem provident
              natus amet, voluptas cum deleniti! Exercitationem doloremque,
              incidunt totam magnam eum inventore facere aperiam soluta
              consequuntur non quo est reprehenderit magni voluptates rerum
              blanditiis id, earum maiores nulla eos. Commodi totam, facere
              dolore delectus sit aperiam consectetur placeat ipsam quia beatae
              laborum natus impedit dolor! Consequuntur incidunt nihil a impedit
              dolorem possimus, voluptate nostrum fuga dolore explicabo quasi
              maiores. Voluptate numquam minima officia nisi impedit voluptates
              inventore.
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque
              dolor accusantium minima ipsam officia ea, recusandae quo
              voluptatum tempore a, minus iure. Labore, incidunt voluptatibus?
              Exercitationem ipsum vitae quo deserunt recusandae autem provident
              natus amet, voluptas cum deleniti! Exercitationem doloremque,
              incidunt totam magnam eum inventore facere aperiam soluta
              consequuntur non quo est reprehenderit magni voluptates rerum
              blanditiis id, earum maiores nulla eos. Commodi totam, facere
              dolore delectus sit aperiam consectetur placeat ipsam quia beatae
              laborum natus impedit dolor! Consequuntur incidunt nihil a impedit
              dolorem
            </p>
          </div>
        </div>
      )}
      {isSignedIn && (
        <div className="after-login">
          {/* applicant image & name,email,mobilenumber */}
          <div className="d-flex justify-content-evenly align-items-center flex-wrap google-profile">
            <img
              src={currentUser.profileImageUrl}
              width="150px"
              alt=""
              className="rounded-circle"
            />
            <div>
              <p className="lead fs-3 text-light">
                {currentUser.firstName} {currentUser.lastName}
              </p>
              <p className="lead">{currentUser.email}</p>
              <p className="lead">{currentUser.mobileNumber}</p>
            </div>
          </div>
          {/* role selection */}
          <div className="role p-5 mx-xl-auto">
            <label className="form-label fs-4">*Please choose your role</label>
            {error.length !== 0 && (
              <p
                className="text-danger fs-5"
                style={{ fontFamily: "sans-serif" }}
              >
                {error}
              </p>
            )}
            <div className="d-flex justify-content-evenly flex-wrap py-3 role-radio">
              <div className="form-check">
                <input
                  type="radio"
                  name="role"
                  id="author"
                  className="form-check-input"
                  value="author"
                  onChange={onSelectRole}
                />
                <label htmlFor="author" className="form-check-label">
                  Author
                </label>
              </div>
              <div className="form-check">
                <input
                  type="radio"
                  name="role"
                  id="user"
                  className="form-check-input"
                  value="user"
                  onChange={onSelectRole}
                />
                <label htmlFor="user" className="form-check-label">
                  User
                </label>
              </div>
              <div className="form-check">
                <input
                  type="radio"
                  name="role"
                  id="admin"
                  className="form-check-input"
                  value="admin"
                  onChange={onSelectRole}
                />
                <label htmlFor="admin" className="form-check-label">
                  Admin
                </label>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
