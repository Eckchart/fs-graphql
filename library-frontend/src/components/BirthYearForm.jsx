import { SET_BIRTHYEAR } from "../queries";
import { useState } from "react";
import { useMutation } from "@apollo/client/react";

const BirthYearForm = ({ authors }) => {
  const [name, setName] = useState('')
  const [born, setBorn] = useState('')
  const [updateBirthYear] = useMutation(SET_BIRTHYEAR)

  // `authors` variable is never null here because we checked
  // for that in the Authors component already.

  const handleSubmit = async (e) => {
    e.preventDefault()

    await updateBirthYear({ variables: { name, setBornTo: Number(born) } })

    setName('')
    setBorn('')
  }
  
  return (
    <div>
      <h2>Set birthyear</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>
            name

            {/* the tests wanted to have this `name` property here */}
            <select name="name" required value={name} onChange={({ target }) => setName(target.value)}>
              <option value="" disabled>Select an author</option>
              {authors.map((author) =>
                <option key={author.id} value={author.name}>{author.name}</option>
              )}
            </select>
          </label>
        </div>

        <div>
          <label>
            born
            <input type="number" value={born} onChange={({ target }) => setBorn(target.value)} />
          </label>
        </div>

        <button type="submit">update author</button>
      </form>
    </div>
  )
}

export default BirthYearForm;
