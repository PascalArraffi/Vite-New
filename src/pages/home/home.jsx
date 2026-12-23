import { useState } from 'react'
import { NavLink, useLoaderData, useRevalidator, useRouteLoaderData } from 'react-router'

import http from '../../utils/http'

const Home = () => {
  const { currentUser } = useRouteLoaderData('root-user')
  const data = useLoaderData()
  const revalidator = useRevalidator()

  const [deletingId, setDeletingId] = useState(null)

  const onDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus data fakultas ini?')) {
      return
    }

    setDeletingId(id)

    try {
      const response = await http.delete(`/fakultas/${id}`)

      console.log(response.data)

      await revalidator.revalidate()
    } catch (error) {
      console.log(error.response?.data)
      window.alert('Gagal menghapus data fakultas')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div>
      <h1>WELCOME, {currentUser.name}</h1>

      <ul>
        {data.items.map((fakultas) => {
          const id = fakultas._id

          return (
            <li key={id} className="flex items-center gap-2 py-1">
              <span>{fakultas.name}</span>

              <button
                type="button"
                className="btn btn-error btn-sm"
                onClick={() => onDelete(id)}
                disabled={deletingId === id}
              >
                {deletingId === id ? (
                  <span className="loading loading-spinner loading-xs"></span>
                ) : (
                  'Hapus'
                )}
              </button>
            </li>
          )
        })}
      </ul>

      <NavLink to="/about" className="btn btn-primary">
        GO TO ABOUT PAGE
      </NavLink>
    </div>
  )
}

export default Home
