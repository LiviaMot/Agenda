import { Link } from 'react-router-dom'
import { AuthContext } from '../auth/Context'
import { useContext } from 'react'

export default function Header() {
  const { token } = useContext(AuthContext)
  return (
    <header>
      <h1>Customer API</h1>
      <nav>
        <Link to='/'>
          <button>Inicio</button>
        </Link>

        {
          !token
            ? null
            : <Link to='/customers'>
                <button>
                  Clientes
                </button>
              </Link>
        }

        <Link to='/login'>
          <button>Login</button>
        </Link>
      </nav>
    </header>
  )
}