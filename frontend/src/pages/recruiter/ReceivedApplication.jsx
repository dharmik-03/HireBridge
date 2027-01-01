import { useEffect, useState } from "react"
import api from "../../services/api"
import { Alert, Container, Table, Button, Form } from "react-bootstrap"

const ReceivedApplication = () => {

    const [applications, setApplications] = useState([])
    const [error, setError] = useState("")

    const getApplications = async () => {
        try {
            const response = await api.get("/applications/recruiter-applications")

            setApplications(response.data.applications)
        } catch (error) {
            setError("Failed To Load Applications")
        }
    }

    const updateStatus = async (id, status) => {
        setError("")

        try {
            await api.put(`applications/status/${id}`, {
                status
            })

            getApplications()
        } catch (error) {
            setError(error.response?.data?.message || "Failed To update status")
        }
    }

    const viewResume = async (id) => {
        setError("")

        try {
            const response = await api.get(`/applications/resume/${id}`)

            window.open(response.data.resumeUrl, "_blank", "noopener,noreferrer")
        } catch (error) {
            setError(error.response?.data?.message || "Failed To Load Resume")
        }
    }

    useEffect(() => {
        getApplications()
    }, [])

    return (
        <>

            <Container className="py-4">

                <h2 className="mb-4">Received Applications</h2>

                {error && <Alert variant="danger">{error}</Alert>}

                <Table responsive bordered hover className="align-middle bg-white">

                    <thead className="table-light">
                        <tr>
                            <th>Candidate</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Job Title</th>
                            <th>Status</th>
                            <th>Resume</th>
                        </tr>
                    </thead>

                    <tbody>
                        {applications.map((application) => (
                            <tr key={application._id}>

                                <td>{application.candidate?.name}</td>

                                <td>{application.candidate?.email}</td>

                                <td>{application.candidate?.phone}</td>

                                <td>{application.job?.title}</td>

                                <td>

                                    <Form.Select
                                        size="sm"
                                        value={application.status || ""}
                                        onChange={(e) => updateStatus(application._id, e.target.value)}
                                    >

                                        <option value="" disabled>Select</option>
                                        <option value="pending">Pending</option>
                                        <option value="reviewed">Reviewed</option>
                                        <option value="shortlisted">Shortlisted</option>
                                        <option value="accepted">Accepted</option>
                                        <option value="rejected">Rejected</option>

                                    </Form.Select>

                                </td>

                                <td className="text-nowrap">

                                    <Button
                                        size="sm"
                                        variant="outline-primary"
                                        onClick={() => viewResume(application._id)}
                                    >
                                        View Resume
                                    </Button>

                                </td>

                            </tr>
                        ))}
                    </tbody>

                </Table>

                {applications.length === 0 && !error && (
                    <p className="text-secondary">No Applications Found</p>
                )}

            </Container>

        </>
    )
}

export default ReceivedApplication