import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import Loading from '../UI/Loading'
import { Alert, Form } from 'react-bootstrap'
import { Container, Button, Card } from "react-bootstrap"
import api from "../services/api"
import {useSelector} from "react-redux"
import { toast } from "react-toastify"


const JobDetails = () => {

    const { id } = useParams()

    const {user}=useSelector(state => state.auth)

    const Navigate=useNavigate()

    const [job, setJob] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const [coverLetter, setCoverletter] = useState("")
    const [applying, setApplying] = useState(false)


    const fetchJob = async () => {

        try {
            const res = await api.get(`/jobs/${id}`)

            setJob(res.data.job)

        } catch (error) {
            setError("Failed To fetch job details")
        } finally {
            setLoading(false)
        }
    }


    useEffect(() => {
        fetchJob()
    }, [id])


    if (loading) {
        return <Loading />
    }

    if (error) {
        return <Alert variant='danger'>{error}</Alert>
    }

    if (!job) {
        return <p>Job Not Found</p>
    }


    const handleApply = async () => {
        if (!user) {
            Navigate("/login")
            return
        }

        setApplying(true)

        try {
            const response = await api.post("/applications/apply", {
                jobId: id,
                coverLetter
            })

            toast.success("apply Successfull")

        } catch (error) {
            console.log(error.response?.data)

            toast.error("failed to apply")

        } finally {
            setApplying(false)
        }
    }

    return (
        <>

            <Container className="py-4">

                <Button
                    as={Link}
                    to="/jobs"
                    variant="outline-primary"
                    className="mb-3"
                >
                    Back To Jobs
                </Button>

                <Card className="p-3 p-md-4 shadow-sm">

                    <h2>{job.title}</h2>

                    <hr />

                    <p className="mb-2">Location : {job.location}</p>

                    <p className="mb-2">Salary : ₹{job.salary}</p>

                    <p className="mb-2">Experience : {job.experience}</p>

                    <p className="mb-2">Job Type : {job.jobType}</p>

                    <p className="mb-2">Vacancies : {job.vacancies}</p>

                    <p className="mb-2">Status : {job.status}</p>

                    <hr />

                    <h4 className="mb-3">Job Description :</h4>

                    <p>{job.description}</p>

                    <h4 className="mt-3">Required Skills</h4>

                    <ul>
                        {job.skills?.map((skill, index) => (

                            <li key={index}>
                                {skill}
                            </li>

                        ))}
                    </ul>


                    {(!user || user.role === "candidate") && (
                        <>

                            <hr />

                            {user && (
                                <Form.Group className="mb-3">

                                    <Form.Label>Cover Letter</Form.Label>

                                    <Form.Control
                                        as="textarea"
                                        rows={4}
                                        value={coverLetter}
                                        onChange={(e) => setCoverletter(e.target.value)}
                                        placeholder='Enter Cover Letter'
                                    />

                                </Form.Group>
                            )}

                            <div>
                                <Button
                                    onClick={handleApply}
                                    disabled={applying}
                                    className="px-4"
                                >
                                    {applying ? "Applying..." : "Apply Now"}
                                </Button>
                            </div>

                        </>
                    )}

                </Card>

            </Container>

        </>
    )
}

export default JobDetails