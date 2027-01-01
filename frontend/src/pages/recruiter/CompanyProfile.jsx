import React from 'react'
import { useState } from 'react'
import api from "../../services/api"
import { useEffect } from 'react'
import { Container, Button, Form, Alert, Card, Row, Col } from 'react-bootstrap'

const CompanyProfile = () => {

    const [companyName,setName]=useState("")
    const [description,setDescription]=useState("")
    const [website,setWebsite]=useState("")
    const [location,setLocation]=useState("")
    const [message,setMessage]=useState("")
    const [industry,setIndustry]=useState("")
    const [companySize,setCompanySize]=useState("")
    const [error,setError]=useState("")

    const getProfile=async () => {
        try {
            const response=await api.get("/company/profile")

            console.log(response.data)

            const company=response.data.company

            if(company){
                setName(company.companyName || "")
                setDescription(company.description || "")
                setWebsite(company.website || "")
                setLocation(company.location || "")
                setIndustry(company.industry || "")
                setCompanySize(company.companySize || "")
            }

            console.log(company)
            console.log("company",company?.website)
            console.log("location : ",company?.location)

        } catch (error) {
            console.log(error)

            if(error.response?.status !== 404){
                setError("Failed To Load Profile")
            }
        }
    }

    useEffect(()=>{
        getProfile()
    },[])

    const handleSubmit=async (e) => {
        e.preventDefault()

        setError("")
        setMessage("")

        try {
            const response=await api.put("/company/profile",{
                companyName,
                description,
                website,
                location,
                industry,
                companySize
            })

            setMessage(response.data.message)

        } catch (error) {
            console.log(error)
            setError(error.response?.data?.message || "Update Failed")
        }
    }

    return (
        <>

            <Container className="py-4">

                <Row className="justify-content-center">

                    <Col xs={12} md={8} lg={6}>

                        <h2 className="mb-3">Company Profile</h2>

                        {message && <Alert variant="success">{message}</Alert>}

                        {error && <Alert variant="danger">{error}</Alert>}

                        <Card className="p-4 shadow-sm">

                            <Form onSubmit={handleSubmit}>

                                <Form.Group className="mb-3">
                                    <Form.Label>Name</Form.Label>
                                    <Form.Control value={companyName} onChange={(e)=>setName(e.target.value)} required />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Description</Form.Label>
                                    <Form.Control value={description} onChange={(e)=>setDescription(e.target.value)} required />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Website</Form.Label>
                                    <Form.Control value={website} onChange={(e)=>setWebsite(e.target.value)} required />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Location</Form.Label>
                                    <Form.Control value={location} onChange={(e)=>setLocation(e.target.value)} required />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Industry</Form.Label>
                                    <Form.Control value={industry} onChange={(e)=>setIndustry(e.target.value)} required />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Company Size</Form.Label>
                                    <Form.Control value={companySize} onChange={(e)=>setCompanySize(e.target.value)} required />
                                </Form.Group>

                                <Button type="submit" className="mt-2">
                                    Save Profile
                                </Button>

                            </Form>

                        </Card>

                    </Col>

                </Row>

            </Container>

        </>
    )
}

export default CompanyProfile