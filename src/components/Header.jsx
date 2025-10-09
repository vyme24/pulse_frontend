import { Link } from "react-router-dom"

const Header = () => {
  return (
     <div className="app-header navbar-md black box-shadow-z1">
      <div className="navbar" data-pjax="">
        <a
          data-toggle="collapse"
          data-target="#navbar"
          className="navbar-item pull-right hidden-md-up m-r-0 m-l"
        >
          <i className="material-icons">menu</i>
        </a>{" "}
        <Link to="/" className="navbar-brand md">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            width={32}
            height={32}
          >
            <circle cx={24} cy={24} r={24} fill="rgba(255,255,255,0.2)" />
            <circle
              cx={24}
              cy={24}
              r={22}
              fill="#1c202b"
              className="brand-color"
            />
            <circle cx={24} cy={24} r={10} fill="#ffffff" />
            <circle
              cx={13}
              cy={13}
              r={2}
              fill="#ffffff"
              className="brand-animate"
            />
            <path d="M 14 24 L 24 24 L 14 44 Z" fill="#FFFFFF" />
            <circle cx={24} cy={24} r={3} fill="#000000" />
          </svg>{" "}
          <img src="images/logo.png" alt="." className="hide" />
          <span className="hidden-folded inline">pulse</span>
        </Link>
        <ul className="nav navbar-nav pull-right">
          <li className="nav-item">
            <Link to="/auth/signup" className="nav-link">
              Signup
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/auth/signin" className="nav-link">
              <span className="btn btn-sm rounded primary _600">Signin</span>
            </Link>
          </li>
        </ul>
      
      </div>
    </div>
  )
}

export default Header