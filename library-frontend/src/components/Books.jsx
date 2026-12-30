import { ALL_BOOKS } from "../queries";
import { useQuery } from "@apollo/client/react";
import { useState } from "react";

const Books = (props) => {
  const [selectedGenre, setSelectedGenre] = useState(null);
  const allBooksResult = useQuery(ALL_BOOKS);
  const filteredResult = useQuery(ALL_BOOKS, {
    variables: selectedGenre ? { genre: selectedGenre } : {},

    // need this e.g. when we select genre_X, then the query
    // `allBooks(genre: genre_X)` will be cached. Then we select
    // genre_Y (genre_Y !== genre_X), AND add a new book with genre_X.
    // Then we go back to the `books` page and select (previously,
    // genre_Y was selected) genre_X. Then, we *WON'T* see the newly added book
    // with genre_X, because the query `allBooks(genre: genre_X)` was cached
    // *WITHOUT* our newly added book, so we must force Apollo client to
    // execute the query `allBooks(genre: genre_X)` against our GraphQL
    // server and skip the cache.
    fetchPolicy: 'network-only'
  });

  if (!props.show) {
    return null;
  }

  if (filteredResult.loading || allBooksResult.loading) {
    return <div>Loading...</div>;
  }

  const filteredBooks = filteredResult.data.allBooks;
  const uniqueGenres = [
    ...new Set(allBooksResult.data.allBooks.flatMap((book) => book.genres))
  ];

  return (
    <div>
      <h2>books</h2>
      {selectedGenre && (
        <p>
          in genre <b>{selectedGenre}</b>
        </p>
      )}
      {!selectedGenre && <p><b>all genres</b></p>}

      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>

          {filteredBooks.map((a) => (
            <tr key={a.id}>
              <td>{a.title}</td>
              <td>{a.author.name}</td>
              <td>{a.published}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div>
        {uniqueGenres.map((genre) => (
          <button key={genre} onClick={() => setSelectedGenre(genre)}>
            {genre}
          </button>
        ))}
        <button onClick={() => setSelectedGenre(null)}>all genres</button>
      </div>
    </div>
  );
};

export default Books;
