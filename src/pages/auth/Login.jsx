import { Link } from "react-router-dom";

const Login = () => {
  return (
    <>
  <div className="padding">
    <div className="navbar">
      <div className="pull-center">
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
          <img src="images/logo.png" alt="." className="hide" />{" "}
          <span className="hidden-folded inline">pulse</span>
        </Link>
      </div>
    </div>
  </div>
  <div className="b-t">
    <div className="center-block w-xxl w-auto-xs p-y-md text-center">
      <div className="p-a-md">
        <div>
          <a href="#" className="btn btn-block indigo text-white m-b-sm">
            <i className="fa fa-facebook pull-left" /> Sign in with Facebook
          </a>{" "}
          <a href="#" className="btn btn-block red text-white">
            <i className="fa fa-google-plus pull-left" /> Sign in with Google+
          </a>
        </div>
        <div className="m-y text-sm">OR</div>
        <form name="form" action="/">
          <div className="form-group">
            <input
              type="email"
              className="form-control"
              placeholder="Email"
              required=""
            />
          </div>
          <div className="form-group">
            <input
              type="password"
              className="form-control"
              placeholder="password"
              required=""
            />
          </div>
          <div className="m-b-md">
            <label className="md-check">
              <input type="checkbox" />
              <i className="primary" /> Keep me signed in
            </label>
          </div>
          <button type="submit" className="btn btn-lg black p-x-lg">
            Sign in
          </button>
        </form>
        <div className="m-y">
          <Link to="/auth/forgot" className="_600">
            Forgot password?
          </Link>
        </div>
        <div>
          Do not have an account?{" "}
          <Link to="/auth/signup" className="text-primary _600">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  </div>
</>

  )
};

export default Login;