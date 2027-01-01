import { Row, Col, Card, Button } from 'react-bootstrap'
import "./Home.css"
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

const home = () => {

  const { user } = useSelector(state => state.auth)

  return (
    <>

      <section className='home-hero'>

        <div className='container1 py-5'>

          <h1 className='mb-4'>Find Your Dream Job</h1>

          <p>Connecting talented candidates with great companies</p>

          <div className='d-flex flex-wrap gap-3 mt-3'>

            <Button as={Link} to={"/jobs"}>
              Find Jobs
            </Button>

            <Button as={Link} to="/register" variant="outline-primary">
              Get Started
            </Button>

          </div>

        </div>

        <div className='container2 py-4'>

          <h3 className='mb-4'>HireBridge</h3>

          <Row className="g-3">

            <Col md={4}>
              <Card className="h-100 p-3 shadow-sm">

                <h4>Find Jobs</h4>

                <p className="mb-0">
                  Search job opportunities based on your skills
                </p>

              </Card>
            </Col>

            <Col md={4}>
              <Card className="h-100 p-3 shadow-sm">

                <h4>Easy Apply</h4>

                <p className="mb-0">
                  Upload resume and apply
                </p>

              </Card>
            </Col>

            <Col md={4}>
              <Card className="h-100 p-3 shadow-sm">

                <h4>Track Application</h4>

                <p className="mb-0">
                  Check Application Status
                </p>

              </Card>
            </Col>

          </Row>

        </div>

        <div className='container3 py-4'>

          <h2 className='mb-3'>Looking for talent</h2>

          <p>Find right candidates for your company</p>

          <Button
            as={Link}
            to={user?.role === "recruiter" ? "/recruiter/create-job" : "/register"}
          >
            Start Hiring
          </Button>

        </div>

      </section>

    </>
  )
}

export default home