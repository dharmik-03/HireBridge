import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

import { Link, NavLink, useNavigate } from 'react-router-dom';

import Button from 'react-bootstrap/esm/Button';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/authSlice';

function NavbarComponent() {

  const { user, token } = useSelector(state => state.auth)

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("token")

    dispatch(logout())
    navigate("/login", { replace: true })
  }

  return (
    <Navbar expand="lg" className="bg-white shadow-sm py-3">

      <Container>

        <Navbar.Brand as={Link} to={"/"} className="fw-bold text-success">
          HireBridge
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">

          <Nav className="mx-auto gap-2">

            <Nav.Link as={NavLink} to={"/"}>
              Home
            </Nav.Link>

            {user && token && user.role === "candidate" && (
              <>

                <Nav.Link as={NavLink} to={"/jobs"}>
                  Find Jobs
                </Nav.Link>

                <Nav.Link as={NavLink} to="/candidate/applications">
                  My Applications
                </Nav.Link>

                <Nav.Link as={NavLink} to="/candidate/profile">
                  My Profile
                </Nav.Link>

              </>
            )}

            {user && token && user.role === "recruiter" && (
              <>

                <Nav.Link as={NavLink} to="/recruiter/profile">
                  My Profile
                </Nav.Link>

                <Nav.Link as={NavLink} to="/recruiter/create-job">
                  Create Jobs
                </Nav.Link>

                <Nav.Link as={NavLink} to="/recruiter/my-jobs">
                  My Jobs
                </Nav.Link>

                <Nav.Link as={NavLink} to="/recruiter/applications">
                  Received Applications
                </Nav.Link>

              </>
            )}

            {user && token && user.role === "admin" && (
              <>

                <Nav.Link as={NavLink} to="/admin/users">
                  Manage Users
                </Nav.Link>

                <Nav.Link as={NavLink} to="/admin/jobs">
                  Manage Jobs
                </Nav.Link>

              </>
            )}

          </Nav>

          {user && token ? (
            <>

              <Nav className="gap-2 mt-2 mt-lg-0">

                <Button
                  as={Link}
                  to={`/${user.role}/dashboard`}
                  variant="outline-success"
                >
                  Dashboard
                </Button>

                <Button onClick={handleLogout} variant="outline-danger">
                  Logout
                </Button>

                <Nav.Link>
                  {user.name}
                </Nav.Link>

              </Nav>

            </>

          ) : (

            <Nav className="gap-2 mt-2 mt-lg-0">

              <Button as={Link} to={"/login"} variant="outline-primary">
                Login
              </Button>

              <Button as={Link} to={"/register"}>
                Register
              </Button>

            </Nav>

          )}

        </Navbar.Collapse>

      </Container>

    </Navbar>
  );
}

export default NavbarComponent;