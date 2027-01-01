import { Container, Row, Col } from "react-bootstrap"
import { Link } from "react-router-dom"

const Footer = () => {
    return (
        <footer className="bg-light border-top pt-4 pb-3">

            <Container>

                <Row className="g-4">

                    <Col md={6}>
                        <h2 className="fw-bold text-primary">HireBridge</h2>

                        <p className="text-secondary">
                            Connecting talented candidates with the right companies.
                            Find your dream job with HireBridge.
                        </p>
                    </Col>

                    <Col xs={6} md={3} className="d-flex flex-column gap-2">

                        <h5 className="fw-bold mb-2">Quick Links</h5>

                        <Link to="/" className="text-decoration-none text-secondary">
                            Home
                        </Link>

                        <Link to="/register" className="text-decoration-none text-secondary">
                            Register
                        </Link>

                        <Link to="/login" className="text-decoration-none text-secondary">
                            Login
                        </Link>

                    </Col>

                    <Col xs={6} md={3} className="d-flex flex-column gap-2">

                        <h5 className="fw-bold mb-2">Get Started</h5>

                        <Link to="/jobs" className="text-decoration-none text-secondary">
                            Find a Job
                        </Link>

                        <Link to="/register" className="text-decoration-none text-secondary">
                            Hire Talent
                        </Link>

                    </Col>

                </Row>

                <hr className="mt-4" />

                <p className="text-center text-secondary small mb-0">
                    &copy; 2027 HireBridge. All Rights Reserved.
                </p>

            </Container>

        </footer>
    )
}

export default Footer