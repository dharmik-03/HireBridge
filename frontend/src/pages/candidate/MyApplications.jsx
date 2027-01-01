import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import Loading from '../../UI/Loading'
import api from '../../services/api'
import { Alert, Card, Container, Badge, Row, Col } from 'react-bootstrap'

const MyApplications = () => {

    const [applications, setApplications] = useState([])
    const [loading, setloading] = useState(true)
    const [error, setError] = useState("")

    const getApplications = async () => {
        try {
            const response = await api.get("/applications/my-applications")

            console.log(response.data)

            setApplications(response.data.applications)
        } catch (error) {
            setError("Failed To Load Applications")
        } finally {
            setloading(false)
        }
    }

    useEffect(() => {
        getApplications()
    }, [])

    const getStatusColor = (status) => {
        if (status === "accepted") return "success"
        if (status === "rejected") return "danger"
        if (status === "shortlisted") return "primary"
        if (status === "reviewed") return "info"

        return "warning"
    }

    if (loading) {
        return <Loading />
    }

    return (
        <>

            <Container className="py-4">

                <h2 className="fw-bold">My Applications</h2>

                <p className="text-secondary mb-4">
                    Track your job applications and their status.
                </p>

                {error && <Alert variant="danger">{error}</Alert>}

                {!error && applications.length === 0 && (
                    <Alert variant="info">No Applications Found</Alert>
                )}

                <Row className="g-3">

                    {applications.map((application) => (

                        <Col xs={12} md={6} key={application._id}>

                            <Card className="shadow-sm h-100">

                                <Card.Body className="p-4">

                                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">

                                        <h4 className="mb-0">
                                            {application.job?.title}
                                        </h4>

                                        <Badge
                                            bg={getStatusColor(application.status)}
                                            className="text-capitalize"
                                        >
                                            {application.status}
                                        </Badge>

                                    </div>

                                    <hr />

                                    <p className="mb-2">
                                        <strong>Location : </strong>
                                        {application.job?.location}
                                    </p>

                                    <p className="mb-2">
                                        <strong>Job Type : </strong>
                                        {application.job?.jobType}
                                    </p>

                                    <p className="text-secondary mb-0">
                                        Applied On : {
                                            new Date(application.createdAt).toLocaleDateString()
                                        }
                                    </p>

                                </Card.Body>

                            </Card>

                        </Col>

                    ))}

                </Row>

            </Container>

        </>
    )
}

export default MyApplications