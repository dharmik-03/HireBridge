import React, { useEffect, useState } from 'react'
import api from "../../services/api"
import { useSelector } from 'react-redux'
import { Alert, Container, Row, Col, Card } from 'react-bootstrap'

const RecruiterDashboard = () => {
  const { user } = useSelector((state) => state.auth)

  const [jobs, setJobs] = useState([])
  const [applications, setApplications] = useState([])
  const [error, setError] = useState("")

  const getDashboardData = async () => {
    try {
      const jobResponse = await api.get("/jobs/my-jobs")

      const applicationResponse = await api.get("applications/recruiter-applications")

      setJobs(jobResponse.data.jobs)
      setApplications(applicationResponse.data.applications)
    } catch (error) {
      setError("Failed To Load Dashboard")
    }
  }

  useEffect(() => {
    getDashboardData()
  }, [])

  const openJobs = jobs.filter(job => job.status === "open")
  const closedJobs = jobs.filter(job => job.status === "closed")
  const shortlisted = applications.filter(application => application.status === "shortlisted")
  const accepted = applications.filter(application => application.status === "accepted")
  const rejected = applications.filter(application => application.status === "rejected")
  const pending = applications.filter(application => application.status === "pending")

  return (
    <>

      <Container className="py-4">

        <h2 className="mb-3">Recruiter Dashboard</h2>

        <p className="mb-4">Welcome , {user?.name}</p>

        {error && <Alert variant='danger'>{error}</Alert>}

        <Row className='g-3'>

          <Col md={4}>
            <Card className="h-100">
              <Card.Body className="p-3">
                <h4>Total Jobs</h4>
                <h2>{jobs.length}</h2>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100">
              <Card.Body className="p-3">
                <h4>Total Application</h4>
                <h2>{applications.length}</h2>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100">
              <Card.Body className="p-3">
                <h4>Open Jobs</h4>
                <h2>{openJobs.length}</h2>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100">
              <Card.Body className="p-3">
                <h4>Closed Jobs</h4>
                <h2>{closedJobs.length}</h2>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100">
              <Card.Body className="p-3">
                <h4>Shortlisted Jobs</h4>
                <h2>{shortlisted.length}</h2>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100">
              <Card.Body className="p-3">
                <h4>Accepted Jobs</h4>
                <h2>{accepted.length}</h2>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100">
              <Card.Body className="p-3">
                <h4>rejected Jobs</h4>
                <h2>{rejected.length}</h2>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100">
              <Card.Body className="p-3">
                <h4>pending Jobs</h4>
                <h2>{pending.length}</h2>
              </Card.Body>
            </Card>
          </Col>

        </Row>

      </Container>

      <hr />

    </>
  )
}

export default RecruiterDashboard