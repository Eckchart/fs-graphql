import { SET_BIRTHYEAR } from "../queries";
import { useState } from "react";
import { useMutation } from "@apollo/client/react";

const BirthYearForm = () => {
  const [name, setName] = useState('')
  const [born, setBorn] = useState('')
  const [updateBirthYear] = useMutation(SET_BIRTHYEAR)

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
            <input value={name} onChange={({ target }) => setName(target.value)} />
          </label>
        </div>

        <div>
          <label>
            born
            <input value={born} onChange={({ target }) => setBorn(target.value)} />
          </label>
        </div>

        <button type="submit">update author</button>
      </form>
    </div>
  )
}

export default BirthYearForm;
