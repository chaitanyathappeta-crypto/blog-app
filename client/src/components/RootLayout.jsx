import { Outlet, useNavigation, useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { ClerkProvider } from "@clerk/clerk-react";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Publishable Key");
}

function RootLayout() {
  const navigation = useNavigation();
  const navigate = useNavigate()
  console.log(navigation.state)
  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: "grey",
          colorText: "black",
        },
      }}
      routerPush={(to) => navigate(to)}
      // routerReplace={(to) => navigate(to, { replace: true })}
      publishableKey={PUBLISHABLE_KEY}
    // afterSignOutUrl="/"
    >
      <Header />
      {navigation.state === "loading" && (
        <h1 className="spinner-border text-primary m-5 p-5">
          <p>Loading...</p>
        </h1>
      )}
      <main className="container" style={{ minHeight: "90vh" }}>
        <Outlet />
      </main>
      <Footer />
    </ClerkProvider>
  );
}

export default RootLayout;
