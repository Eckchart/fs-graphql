import { ALL_BOOKS, ME } from "../queries";
import { useQuery } from "@apollo/client/react";

const Recommend = (props) => {
  const meResult = useQuery(ME)
  const favoriteGenre = meResult.data?.me?.favoriteGenre

  const filteredResult = useQuery(ALL_BOOKS, {
    variables: { genre: favoriteGenre },
    skip: !favoriteGenre
    // NO NEED FOR `fetchPolicy: 'network-only'` HERE WHEN WE
    // ADD A NEW BOOK BCZ WE HAVE ONLY ONE POSSIBLE GENRE
    // SELECTED, so the refetchQueries in NewBook.jsx takes care of it.
  });

  if (!props.show) {
    return null;
  }

  // When a query is skipped, its .loading is false and
  // its .data is undefined.
  // This check is basically enough btw.
  if (!filteredResult.data) {
    return <div>Loading...</div>;
  }

  const filteredBooks = filteredResult.data.allBooks;

  return (
    <div>
      <h2>recommendations</h2>
      <p>books in your favorite genre <b>{favoriteGenre}</b></p>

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
    </div>
  );
};

export default Recommend;
