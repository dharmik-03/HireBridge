import { useEffect, useState } from "react"
import api from "../../services/api"
import { Alert, Container, Button, Table } from "react-bootstrap"
import { Link } from "react-router-dom"

const MyJobs = () => {

    const [jobs, setJobs] = useState([])
    const [error, setError] = useState("")

    const getJobs = async () => {
        try {
            const response = await api.get("/jobs/my-jobs")

            setJobs(response.data.jobs)
        } catch (error) {
            console.log(error.message)

            setError("Failed To Load Jobs")
        }
    }

    const deleteJob = async (id) => {

        const confirmDelete = window.confirm("Are you sure want to delete this job")
        if (!confirmDelete) {
            return
        }

        try {
            await api.delete(`/jobs/${id}`)

            getJobs()
        } catch (error) {
            setError(error.response?.data?.message || "Failedto delete job")
        }

    }

    const changeStatus = async (job) => {
        try {
            const status = job.status === "open" ? "closed" : "open"

            await api.put(`/jobs/${job._id}`, {
                status
            })

            getJobs()
        } catch (error) {
            setError(error.response?.data?.message || "Failed To Update Status")
        }
    }

    useEffect(() => {
        getJobs()
    }, [])

    return (
        <>

            <Container className="py-4">

                <h2 className="mb-4">My Jobs</h2>

                {error && <Alert variant="danger">{error}</Alert>}

                <Table responsive bordered hover className="align-middle bg-white">

                    <thead className="table-light">
                        <tr>
                            <th>Title</th>
                            <th>Location</th>
                            <th>Salary</th>
                            <th>Job Type</th>
                            <th>Vacancies</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {jobs.map((job) => (
                            <tr key={job._id}>

                                <td>{job.title}</td>
                                <td>{job.location}</td>
                                <td>{job.salary}</td>
                                <td>{job.jobType}</td>
                                <td>{job.vacancies}</td>

                                <td>
                                    <span className={job.status === "open" ? "text-success" : "text-danger"}>
                                        {job.status}
                                    </span>
                                </td>

                                <td className="text-nowrap">

                                    <Button
                                        as={Link}
                                        to={`/recruiter/edit-job/${job._id}`}
                                        size="sm"
                                        className="me-2"
                                    >
                                        Edit
                                    </Button>

                                    <Button
                                        variant="danger"
                                        size="sm"
                                        className="me-2"
                                        onClick={() => deleteJob(job._id)}
                                    >
                                        Delete
                                    </Button>

                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        onClick={()=>changeStatus(job)}
                                    >
                                        {job.status === "open" ? "Close Job" : "Open Job"}
                                    </Button>

                                </td>

                            </tr>
                        ))}
                    </tbody>

                </Table>

                {jobs.length === 0 && !error && <p>No Jobs Found</p>}

            </Container>

        </>
    )
}

export default MyJobs