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

            <Container>


                <Button as={Link} to="/jobs">back To Jobs</Button>



                <Card>


                    <h2>{job.title}</h2>

                    <hr />

                    <p>Location : {job.location}</p>

                    <p>Salary : ₹{job.salary}</p>

                    <p>Experience : {job.experience}</p>

                    <p>Job Type : {job.jobType}</p>

                    <p>Vacancies : {job.vacancies}</p>

                    <p>Status : {job.status}</p>


                    <hr />

                    <h4>job Description :</h4>
                    <p>{job.description}</p>

                    <h4>Required Skills</h4>

                    <ul>
                        {job.skills?.map((skill, index) => (

                            <li key={index}>
                                {skill}

                            </li>
                        ))}
                    </ul>





                    {(!user || user.role === "candidate") && (
                        <>

                            {user && (
                                <Form.Group>


                                    <Form.Label>Cover Letter</Form.Label>

                                    <Form.Control as="textarea" rows={4} value={coverLetter} onChange={(e) => setCoverletter(e.target.value)} placeholder='Enter Cover Letter' />
                                </Form.Group>
                            )}


                            <Button onClick={handleApply} disabled={applying}>{applying ? "Applying...":"Apply Now"}</Button>

                        </>
                    )}
                </Card>
            </Container>
        </>
    )
}

export default JobDetails