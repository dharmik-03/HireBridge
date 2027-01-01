import React from 'react'
import { useState } from 'react'
import { Container, Form, Button, Row, Col, Card } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { registerUser } from '../redux/authSlice'
import { toast } from "react-toastify"

const Register = () => {

  const [data,setData]=useState({
    name:"",
    email:"",
    phone:"",
    password:"",
    role:""
  })

  const dispatch=useDispatch()
  const navigate=useNavigate()

  const {loading,error}=useSelector(state=>state.auth)

  const handleChange=(e)=>{
    setData({
      ...data,
      [e.target.name]:e.target.value
    })
  }

  const handleSubmit=async (e) => {
    e.preventDefault()

    const result=await dispatch(registerUser(data))

    if(registerUser.fulfilled.match(result)){
      toast.success("register Successfull")

      navigate("/login")
    }
  }

  return (
    <>

      <Container className="py-4">

        <Row className="justify-content-center">

          <Col xs={12} md={7} lg={5}>

            <Card className="p-4 shadow-sm">

              <h2 className="text-center mb-3">Register</h2>

              <Form onSubmit={handleSubmit}>

                <Form.Label>
                  Full name
                </Form.Label>

                <Form.Control name="name" value={data.name} onChange={handleChange} minLength={3} required className="mb-3" />

                <Form.Label>
                  Email
                </Form.Label>

                <Form.Control type="email" name='email' value={data.email} onChange={handleChange} minLength={3} required className="mb-3" />

                <Form.Label>
                  Phone
                </Form.Label>

                <Form.Control name="phone" value={data.phone} onChange={handleChange} minLength={3} required className="mb-3" />

                <Form.Label>
                  Password
                </Form.Label>

                <Form.Control type="password" name='password' value={data.password} onChange={handleChange} minLength={6} required className="mb-3" />

                <Form.Label>
                  Role :
                </Form.Label>

                <select name="role" value={data.role} onChange={handleChange} required className="form-select mb-3">

                  <option value="">select role</option>
                  <option value="candidate">Candidate</option>
                  <option value="recruiter">Recruiter</option>

                </select>

                <Button type='submit' className="w-100 mt-2">
                  Register
                </Button>

                <p className="text-center mt-3 mb-0">
                  Already Have an Account ? <Link to="/login" className="text-decoration-none">Login</Link>
                </p>

              </Form>

            </Card>

          </Col>

        </Row>

      </Container>

    </>
  )
}

export default Register