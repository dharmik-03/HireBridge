import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { Container, Card, Row, Col, Button, Alert } from "react-bootstrap"
import api from "../../services/api"

const CandidateDashboard = () => {

  const { user } = useSelector(state => state.auth)

  const [applications, setApplications] = useState([])
  const [error, setError] = useState("")

  const getApplications = async () => {
    try {
      const response = await api.get("/applications/my-applications")

      setApplications(response.data.applications)

    } catch (error) {
      setError("Failed To Load Applications")
    }
  }

  useEffect(() => {
    getApplications()
  }, [])

  const pending = applications.filter(application => application.status === "pending")
  const reviewed = applications.filter(application => application.status === "reviewed")
  const shortlisted = applications.filter(application => application.status === "shortlisted")
  const accepted = applications.filter(application => application.status === "accepted")
  const rejected = applications.filter(application => application.status === "rejected")

  return (
    <>

      <Container className="py-4">

        <h2 className="fw-bold">Candidate Dashboard</h2>

        <p className="text-secondary mb-4">Welcome, {user?.name}</p>

        {error && <Alert variant="danger">{error}</Alert>}

        <Row className="g-3 mb-4">

          <Col md={4}>
            <Card>
              <Card.Body>
                <h4>Total Applied Jobs</h4>
                <h2>{applications.length}</h2>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card>
              <Card.Body>
                <h4>Pending Applications</h4>
                <h2>{pending.length}</h2>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card>
              <Card.Body>
                <h4>Reviewed Applications</h4>
                <h2>{reviewed.length}</h2>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card>
              <Card.Body>
                <h4>Shortlisted Applications</h4>
                <h2>{shortlisted.length}</h2>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card>
              <Card.Body>
                <h4>Accepted Applications</h4>
                <h2>{accepted.length}</h2>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card>
              <Card.Body>
                <h4>Rejected Applications</h4>
                <h2>{rejected.length}</h2>
              </Card.Body>
            </Card>
          </Col>

        </Row>

        <Row className="g-3">

          <Col xs={12} md={6} lg={4}>

            <Card className="p-4 shadow-sm h-100">

              <h4 className="mb-3">My Profile</h4>

              <p className="text-secondary">
                Manage Your Profile And Resume
              </p>

              <Button as={Link} to="/candidate/profile" className="mt-auto">
                Manage Profile
              </Button>

            </Card>

          </Col>

          <Col xs={12} md={6} lg={4}>

            <Card className="p-4 shadow-sm h-100">

              <h4 className="mb-3">Find Jobs</h4>

              <p className="text-secondary">
                Explore Available Job Opportunities.
              </p>

              <Button as={Link} to="/jobs" className="mt-auto">
                Browse Jobs
              </Button>

            </Card>

          </Col>

          <Col xs={12} md={6} lg={4}>

            <Card className="p-4 shadow-sm h-100">

              <h4 className="mb-3">My Applications</h4>

              <p className="text-secondary">
                Track Your Job Application Status.
              </p>

              <Button as={Link} to="/candidate/applications" className="mt-auto">
                View Applications
              </Button>

            </Card>

          </Col>

        </Row>

      </Container>

    </>
  )
}

export default CandidateDashboard