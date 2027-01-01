import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import api from '../../services/api'
import { Alert, Container, Card, Form, Button } from 'react-bootstrap'

const candidateProfile = () => {
    const [education, setEducation] = useState("")
    const [skills, setSkills] = useState("")
    const [experience, setExperience] = useState("")
    const [location, setLocation] = useState("")
    const [bio, setBio] = useState("")
    const [message, setMessage] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const [resume, setResume] = useState(null)
    const [uploading, setUploading] = useState(false)

    const getProfile = async () => {
        try {

            const responce = await api.get("/candidate/profile")

            const profile = responce.data.profile

            if (profile) {
                setEducation(profile.education)
                setSkills(profile.skills?.join(", ") || "")
                setExperience(profile.experience || "")
                setLocation(profile.location || "")
                setBio(profile.Bio || "")
            }
        } catch (error) {
            console.log(error.response?.status)
            console.log(error.response?.data)

            if (error.response?.status !== 404) {
                setError("failed to load profile")
            }
        }
    }

    useEffect(() => {
        getProfile()
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault()

        setLoading(true)
        setError("")
        setMessage("")

        try {
            const response = await api.put("/candidate/profile", {
                education,
                skills: skills.split(",").map(skill =>
                    skill.trim()).filter(Boolean),
                experience,
                location,
                Bio: bio
            })

            setMessage(response?.data.message)
        } catch (error) {
            setError(error.response?.data?.message || "Profile Update Failed")
        } finally {
            setLoading(false)
        }
    }

    const handleResumeUploading = async (e) => {
        e.preventDefault()

        setError("")
        setMessage("")

        if (!resume) {
            setError("Please Select A Resume")
            return
        }

        setUploading(true)

        try {
            const formData = new FormData()

            formData.append("resume", resume)

            const response = await api.post("/candidate/resume", formData)

            setMessage(response.data.message)
        } catch (error) {
            setError(error.response?.data?.message || "resume upload failed")
        } finally {
            setUploading(false)
        }
    }

    return (
        <>

            <Container className="py-4">

                <h2 className="fw-bold mb-4">My Profile</h2>

                <Card className="p-3 p-md-4 shadow-sm mb-4">

                    {message && <Alert variant='success'>{message}</Alert>}

                    {error && <Alert variant='danger'>{error}</Alert>}

                    <Form onSubmit={handleSubmit}>

                        <Form.Group className="mb-3">

                            <Form.Label>Education</Form.Label>

                            <Form.Control
                                value={education}
                                onChange={(e) => setEducation(e.target.value)}
                                placeholder='Enter Education'
                            />

                        </Form.Group>

                        <Form.Group className="mb-3">

                            <Form.Label>Skills</Form.Label>

                            <Form.Control
                                value={skills}
                                onChange={(e) => setSkills(e.target.value)}
                                placeholder='Enter Skills'
                            />

                        </Form.Group>

                        <Form.Group className="mb-3">

                            <Form.Label>Experience</Form.Label>

                            <Form.Control
                                value={experience}
                                onChange={(e) => setExperience(e.target.value)}
                                placeholder='Enter Experience'
                            />

                        </Form.Group>

                        <Form.Group className="mb-3">

                            <Form.Label>Location</Form.Label>

                            <Form.Control
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                placeholder='Enter Location'
                            />

                        </Form.Group>

                        <Form.Group className="mb-3">

                            <Form.Label>Bio</Form.Label>

                            <Form.Control
                                value={bio}
                                onChange={(e) => setBio(e.target.value)}
                                placeholder='Enter Bio'
                            />

                        </Form.Group>

                        <Button type="submit" className="mt-2 px-4">
                            {loading ? "Saving..." : "Update Profile"}
                        </Button>

                    </Form>

                </Card>

                <Card className="p-3 p-md-4 shadow-sm">

                    <Form onSubmit={handleResumeUploading}>

                        <Form.Group className="mb-3">

                            <Form.Label>Select Resume (PDF)</Form.Label>

                            <Form.Control
                                type='file'
                                accept='.pdf'
                                onChange={(e) => setResume(e.target.files[0])}
                            />

                        </Form.Group>

                        <Button
                            type='submit'
                            disabled={uploading}
                            className="px-4"
                        >
                            {uploading ? "Uploading resume" : "Upload Resume"}
                        </Button>

                    </Form>

                </Card>

            </Container>

        </>
    )
}

export default candidateProfile