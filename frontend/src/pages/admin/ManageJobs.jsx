import { useEffect, useState } from "react"
import api from "../../services/api"
import { Container, Table, Button, Alert } from "react-bootstrap"

const ManageJobs = () => {

    const [jobs, setJobs] = useState([])
    const [error, setError] = useState("")

    const getJobs = async () => {
        try {
            const response = await api.get("/admin/jobs")

            setJobs(response.data.jobs)
        } catch (error) {
            setError("Failed To Load Jobs")
        }
    }

    useEffect(() => {
        getJobs()
    }, [])

    const changeStatus = async (job) => {
        setError("")

        try {

            const status = job.status === "open" ? "closed" : "open"

            await api.put(`/admin/jobs/status/${job._id}`, {
                status
            })

            getJobs()
        } catch (error) {
            setError(error.response?.data?.message || "Failed To Update Status")
        }
    }

    return (
        <Container className="py-4">

            <h2 className="mb-3">Manage Jobs</h2>

            {error && <Alert variant="danger">{error}</Alert>}

            <Table responsive bordered hover className="align-middle">

                <thead className="table-light">
                    <tr>
                        <th>Title</th>
                        <th>Company</th>
                        <th>Location</th>
                        <th>Salary</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {jobs.map((job) => (
                        <tr key={job._id}>

                            <td>{job.title}</td>
                            <td>{job.company?.companyName}</td>
                            <td>{job.location}</td>
                            <td>{job.salary}</td>
                            <td>{job.status}</td>

                            <td>
                                <Button size="sm" onClick={()=>changeStatus(job)}>
                                    {job.status === "open" ? "Close Job" : "Open Job"}
                                </Button>
                            </td>

                        </tr>
                    ))}
                </tbody>

            </Table>

            {jobs.length === 0 && !error && <p>No Jobs Found</p>}

        </Container>
    )
}

export default ManageJobs