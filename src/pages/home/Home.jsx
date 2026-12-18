import { NavLink, useRouteLoaderData } from 'react-router'

const Home = () => {
  const {currentUser} = useRouteLoaderData('root-user')
  return (
    <div>
      <h1>Welcome, {currentUser.name} ({currentUser.email}) </h1>

      <NavLink to="/about" className="btn btn-primary">
        GO TO ABOUT PAGE
      </NavLink>
    </div>
  )
}

export default Home
