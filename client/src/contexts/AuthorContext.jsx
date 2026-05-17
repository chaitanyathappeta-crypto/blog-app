import { createContext, useState ,useEffect} from "react";
export const userContextObj = createContext();

function AuthorContext({ children }) {
  let userData = {
    firstName: "",
    lastName: "",
    email: "",
    profileImageUrl: "",
    role:''
  };
  const [currentUser, setCurrentUser] = useState(userData);

  useEffect(() => {
    console.log("effect-1")
    const storedData = localStorage.getItem('currentUser');
   // console.log("stored data from effect-1",storedData)
    if (storedData) {
      setCurrentUser(JSON.parse(storedData));
    }
  }, []);

  
  return (
    <userContextObj.Provider value={{ currentUser, setCurrentUser }}>
      {children}
    </userContextObj.Provider>
  );
}

export default AuthorContext;
