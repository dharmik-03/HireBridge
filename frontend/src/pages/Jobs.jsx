import { useState, useEffect } from "react"
import Loading from "../UI/Loading"
import { Container, Alert, Col, Row, Button, Card, Form, Badge } from "react-bootstrap"
import api from "../services/api"
import { Link } from "react-router-dom"

const Jobs = () => {

    const [jobs, setJobs] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const [search, setSearch] = useState("")
    const [location, setLocation] = useState("")
    const [jobType, setJobType] = useState("")
    const [experience, setExperience] = useState("")
    const [page, setpage] = useState(1)
    const [totalPages, SetTotalPages] = useState(1)

    const fetchJobs = async () => {

        setLoading(true)
        setError("")

        try {
            const res = await api.get("/jobs", {
                params: {
                    search,
                    location,
                    jobType,
                    experience,
                    page,
                    limit: 6
                }
            })

            setJobs(res.data.jobs)
            SetTotalPages(res.data.totalPages)

        } catch (error) {
            setError("Failed to fetch jobs")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchJobs()
    }, [search, location, jobType, experience, page])

    return (
        <Container className="py-4">

            <h2 className="fw-bold mb-2">Find Jobs</h2>

           

            <Card className="border-0 shadow-sm p-3 mb-4">

                <Row className="g-3">

                    <Col xs={12} sm={6} lg={3}>
                        <Form.Label>Search Jobs</Form.Label>

                        <Form.Control
                            placeholder="Job title"
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value)
                                setpage(1)
                            }}
                        />
                    </Col>

                    <Col xs={12} sm={6} lg={3}>
                        <Form.Label>Location</Form.Label>

                        <Form.Control
                            placeholder="Enter location"
                            value={location}
                            onChange={(e) => {
                                setLocation(e.target.value)
                                setpage(1)
                            }}
                        />
                    </Col>

                    <Col xs={12} sm={6} lg={3}>
                        <Form.Label>Job Type</Form.Label>

                        <Form.Select
                            value={jobType}
                            onChange={(e) => {
                                setJobType(e.target.value)
                                setpage(1)
                            }}
                        >
                            <option value="">All Job Types</option>
                            <option value="Full-Time">Full Time</option>
                            <option value="Part-Time">Part Time</option>
                            <option value="Internship">Internship</option>
                            <option value="Contract">Contract</option>
                        </Form.Select>
                    </Col>

                    <Col xs={12} sm={6} lg={3}>
                        <Form.Label>Experience</Form.Label>

                        <Form.Control
                            placeholder="Enter experience"
                            value={experience}
                            onChange={(e) => {
                                setExperience(e.target.value)
                                setpage(1)
                            }}
                        />
                    </Col>

                </Row>

            </Card>

            {loading && <Loading />}

            {error && (
                <Alert variant="danger">{error}</Alert>
            )}

            {!loading && !error && jobs.length === 0 && (
                <div className="text-center py-5">
                    <h4>No Jobs Found</h4>
                    <p className="text-secondary">
                        Try changing your search or filters.
                    </p>
                </div>
            )}

            {!loading && !error && (

                <Row className="g-4">

                    {jobs.map((job) => (

                        <Col xs={12} md={6} lg={4} key={job._id}>

                            <Card className="h-100 shadow-sm">

                                <Card.Body className="d-flex flex-column">

                                    <div className="mb-3">

                                        <Badge bg="light" text="primary">
                                            {job.jobType}
                                        </Badge>

                                    </div>

                                    <h4 className="fw-bold">
                                        {job.title}
                                    </h4>

                                    <p className="text-secondary">
                                        {job.company?.companyName}
                                    </p>

                                    <hr />

                                    <p className="mb-2">
                                        <strong>Location:</strong> {job.location}
                                    </p>

                                    <p className="mb-2">
                                        <strong>Salary:</strong> ₹{job.salary}
                                    </p>

                                    <p className="mb-3">
                                        <strong>Experience:</strong> {job.experience}
                                    </p>

                                    <Button
                                        as={Link}
                                        to={`/jobs/${job._id}`}
                                        className="mt-auto w-100"
                                        variant="outline-secondary"
                                    >
                                        View Details
                                    </Button>

                                </Card.Body>

                            </Card>

                        </Col>

                    ))}

                </Row>

            )}

            {!loading && !error && totalPages > 1 && (

                <div className="d-flex justify-content-center align-items-center gap-3 my-4">

                    <Button
                        variant="outline-primary"
                        disabled={page <= 1}
                        onClick={() => setpage(page - 1)}
                    >
                        Previous
                    </Button>

                    <span className="text-secondary">
                        {page} of {totalPages}
                    </span>

                    <Button
                        variant="outline-primary"
                        disabled={page >= totalPages}
                        onClick={() => setpage(page + 1)}
                    >
                        Next
                    </Button>

                </div>

            )}

        </Container>
    )
}

export default Jobs