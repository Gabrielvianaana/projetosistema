import {Link} from 'react-router-dom'
import Logo from '../imagem.jpg'

const Nav = () => {
  return (
    <header className="bg-gray-800 text-white p-4 shadow-md">
      <nav className="container mx-auto flex justify-between items-center">
        <img src={Logo} alt="logo" className="h-10 w-auto"/>
        <ul>
          <li>
            <Link to="/" >Home</Link>
          </li>
          <li>
            <Link to="/cliente">Cliente</Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Nav