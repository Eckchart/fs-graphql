import { useState } from "react";
import Authors from "./components/Authors";
import Books from "./components/Books";
import NewBook from "./components/NewBook";
import LoginForm from "./components/LoginForm";
import { useApolloClient } from "@apollo/client/react";

const App = () => {
  const [token, setToken] = useState(localStorage.getItem("userToken"));
  const [page, setPage] = useState("authors");
  const client = useApolloClient()

  const handleLogout = () => {
    localStorage.removeItem("userToken")
    setToken(null)
    setPage("authors")
    client.resetStore()  // reset cache
  }
  
  return (
    <div>
      <div>
        <button onClick={() => setPage("authors")}>authors</button>
        <button onClick={() => setPage("books")}>books</button>
        {token && <button onClick={() => setPage("add")}>add book</button>}
        {!token && <button onClick={() => setPage("login")}>login</button>}
        {token && <button onClick={handleLogout}>logout</button>}
      </div>

      <Authors show={page === "authors"} token={token} />
      <Books show={page === "books"} />
      <NewBook show={page === "add"} />
      <LoginForm show={page === "login"} setToken={setToken} />
    </div>
  );
};

export default App;
