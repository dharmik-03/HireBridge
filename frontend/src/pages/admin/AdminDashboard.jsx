import React, { useEffect, useState } from 'react'
import api from '../../services/api'
import { Alert, Container, Card, Row, Col } from 'react-bootstrap'

const adminDashboard = () => {

  const [stats,setStats]=useState({})
  const [error,setError]=useState("")

  const getStats=async () => {
    try {
      const response=await api.get("/admin/dashboard")

      setStats(response.data)
    } catch (error) {
      setError("failed To load")
    }
  }

  useEffect(()=>{
    getStats()
  })

  return (
    <>

      <Container className="py-4">

        <h2 className="mb-3">Admin Dashboard</h2>

        {error && <Alert variant='danger'>{error}</Alert>}

        <Row className="g-3">

          <Col md={4}>
            <Card>
              <Card.Body className="p-3">

                <h4>Total Users</h4>

                <h2>{stats.totalUsers}</h2>

              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card>
              <Card.Body className="p-3">

                <h4>Total Candidates</h4>

                <h2>{stats.totalCandidates}</h2>

              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card>
              <Card.Body className="p-3">

                <h4>Total Recruiters</h4>

                <h2>{stats.totalrecruiter}</h2>

              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card>
              <Card.Body className="p-3">

                <h4>Total Companies</h4>

                <h2>{stats.totalCompnies}</h2>

              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card>
              <Card.Body className="p-3">

                <h4>Total Jobs</h4>

                <h2>{stats.totalJobs}</h2>

              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card>
              <Card.Body className="p-3">

                <h4>Total Applications</h4>

                <h2>{stats.totalApplication}</h2>

              </Card.Body>
            </Card>
          </Col>

        </Row>

      </Container>

    </>
  )
}

export default adminDashboard