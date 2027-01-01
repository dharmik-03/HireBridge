import { useDispatch, useSelector } from "react-redux"
import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { loginUser } from "../redux/authSlice"
import { Container, Row, Col, Form, Button, Card, Alert } from "react-bootstrap"
import { toast } from "react-toastify"

const Login = () => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { loading, error } = useSelector((state) => state.auth)

  const handleSubmit = async (e) => {
    e.preventDefault()

    const result = await dispatch(loginUser({ email, password }))

    if (loginUser.fulfilled.match(result)) {

      toast.success("Login Successfull")

      const { user, token } = result.payload

      localStorage.setItem("user", JSON.stringify(user))
      localStorage.setItem("token", token)

      navigate(`/${user.role}/dashboard`)
    }else{
      toast.error("Login Failed")
    }
  }

  return (
    <>

      <Container className="py-5">

        <Row className="justify-content-center">

          <Col xs={12} md={6} lg={5}>

            <Card className="p-4 shadow-sm">

              <h2 className="text-center mb-2">Welcome back</h2>

              <p className="text-center text-secondary mb-4">
                login to your HireBridge Account
              </p>

              {error && <Alert variant="danger">{error}</Alert>}

              <Form onSubmit={handleSubmit}>

                <Form.Group className="mb-3">

                  <Form.Label>
                    Email Address
                  </Form.Label>

                  <Form.Control type="email" placeholder="Enter Your Email" value={email} onChange={(e) => setEmail(e.target.value)} required />

                </Form.Group>

                <Form.Group className="mb-3">

                  <Form.Label>
                    Password
                  </Form.Label>

                  <Form.Control type="password" placeholder="Enter Your password" value={password} onChange={(e) => setPassword(e.target.value)} required />

                </Form.Group>

                <Button type="submit" disabled={loading} className="w-100 mt-2">
                  {loading ? " Logging In..." : "Login"}
                </Button>

                <p className="text-center mt-3 mb-0">
                  Dont have account ? <Link to={"/register"} className="text-decoration-none">Register</Link>
                </p>

              </Form>

            </Card>

          </Col>

        </Row>

      </Container>

    </>
  )
}

export default Login