import { useEffect, useState } from "react"
import api from "../../services/api"
import { Alert, Container, Form, Button, Card, Row, Col } from "react-bootstrap"
import { useNavigate, useParams } from "react-router-dom"

const CreateJob = () => {

    const navigate = useNavigate()
    const {id}=useParams()

    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [skills, setSkills] = useState("")
    const [location, setLocation] = useState("")
    const [salary, setSalary] = useState("")
    const [experience, setExperience] = useState("")
    const [jobType, setJobType] = useState("")
    const [vacancies, setVacancies] = useState("")
    const [message, setMessage] = useState("")
    const [error, setError] = useState("")

    const getJob = async () => {
        try {
            const response = await api.get(`/jobs/${id}`)

            const job = response.data.job

            setTitle(job.title)
            setDescription(job.description)
            setSkills(Array.isArray(job.skills)?job.skills.join(", "):job.skills || "")
            setLocation(job.location)
            setSalary(job.salary)
            setExperience(job.experience)
            setJobType(job.jobType)
            setVacancies(job.vacancies)

        } catch (error) {
            console.log(error)
            setError("Failed To Load Job")
        }
    }

    useEffect(() => {
        if (id) {
            getJob()
        }
    }, [id])

    const handleSubmit = async (e) => {
        e.preventDefault()

        setMessage("")
        setError("")

        const data = {
            title,
            description,
            skills: skills.split(",").map(skill => skill.trim()).filter(Boolean),
            location,
            salary,
            experience,
            jobType,
            vacancies: Number(vacancies)
        }

        try {
            if (id) {
                await api.put(`/jobs/${id}`, data)
            } else {
                await api.post("/jobs/create", data)
            }

            navigate("/recruiter/my-jobs")

        } catch (error) {
            console.log(error.message)
            setError(error.response?.data?.message || "Job save Failed")
        }
    }

    return (
        <>

            <Container className="py-4">

                <Row className="justify-content-center">

                    <Col xs={12} md={8} lg={7}>

                        <h2 className="mb-3">{id ? "Edit Job" : "Create Job"}</h2>

                        {message && <Alert variant="success">{message}</Alert>}

                        {error && <Alert variant="danger">{error}</Alert>}

                        <Card className="p-4 shadow-sm">

                            <Form onSubmit={handleSubmit}>

                                <Form.Group className="mb-3">
                                    <Form.Label>Job Title</Form.Label>
                                    <Form.Control value={title} onChange={(e) => setTitle(e.target.value)} required />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Job Description</Form.Label>
                                    <Form.Control as="textarea" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} required />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Skills</Form.Label>
                                    <Form.Control value={skills} onChange={(e) => setSkills(e.target.value)} required />
                                </Form.Group>

                                <Row>

                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Job Location</Form.Label>
                                            <Form.Control value={location} onChange={(e) => setLocation(e.target.value)} required />
                                        </Form.Group>
                                    </Col>

                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Salary</Form.Label>
                                            <Form.Control type="number" value={salary} onChange={(e) => setSalary(e.target.value)} required />
                                        </Form.Group>
                                    </Col>

                                </Row>

                                <Row>

                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Required Experience</Form.Label>
                                            <Form.Control value={experience} onChange={(e) => setExperience(e.target.value)} required />
                                        </Form.Group>
                                    </Col>

                                    <Col md={6}>
                                        <Form.Group className="mb-3">

                                            <Form.Label>Job Type</Form.Label>

                                            <Form.Select value={jobType} onChange={(e) => setJobType(e.target.value)} required>

                                                <option value="">Select</option>
                                                <option value="Full-Time">Full Time</option>
                                                <option value="Part-Time">Part Time</option>
                                                <option value="Internship">Internship</option>
                                                <option value="Contract">Contract</option>

                                            </Form.Select>

                                        </Form.Group>
                                    </Col>

                                </Row>

                                <Form.Group className="mb-3">
                                    <Form.Label>Total Vacancies</Form.Label>
                                    <Form.Control value={vacancies} onChange={(e) => setVacancies(e.target.value)} required />
                                </Form.Group>

                                <Button type="submit" className="mt-2 px-4">
                                    {id ? "Update Job" : "Create Job"}
                                </Button>

                            </Form>

                        </Card>

                    </Col>

                </Row>

            </Container>

        </>
    )
}

export default CreateJob