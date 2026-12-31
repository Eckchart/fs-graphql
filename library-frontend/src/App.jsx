import { useState } from "react";
import Authors from "./components/Authors";
import Books from "./components/Books";
import NewBook from "./components/NewBook";
import LoginForm from "./components/LoginForm";
import { useApolloClient } from "@apollo/client/react";
import Recommend from "./components/Recommend";
import Notification from "./components/Notification";

const App = () => {
  const [token, setToken] = useState(localStorage.getItem("userToken"));
  const [page, setPage] = useState("authors");
  const [errorMessage, setErrorMessage] = useState(null);
  const client = useApolloClient();

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    setToken(null);
    setPage("authors");
    client.resetStore();  // reset cache
  };

  return (
    <div>
      <Notification errorMessage={errorMessage} />

      <div>
        <button onClick={() => setPage("authors")}>authors</button>
        <button onClick={() => setPage("books")}>books</button>
        {token && (
          <>
            <button onClick={() => setPage("add")}>add book</button>
            <button onClick={() => setPage("recommend")}>recommend</button>
            <button onClick={handleLogout}>logout</button>
          </>
        )}
        {!token && <button onClick={() => setPage("login")}>login</button>}
      </div>

      <Authors show={page === "authors"} token={token} />
      <Books show={page === "books"} />

      {/* It's important we check that we are logged in for these too,
       * so that React doesn't render them unnecessarily, which can
       * cause some problems...
       */}
      {token && (
        <>
          <NewBook show={page === "add"} />
          <Recommend show={page === "recommend"} />
        </>
      )}
      {!token && (
        <LoginForm
          show={page === "login"}
          setError={setErrorMessage}
          setToken={setToken}
        />
      )}
    </div>
  );
};

export default App;
