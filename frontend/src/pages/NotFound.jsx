
import { Container,Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (

    <>
    
    <Container>

      <h1>404</h1>

        <h1>Page Not Found</h1>

        <p>This page does not exist</p>


        <Button as={Link} to="/" >Back To home</Button>
    </Container>
    
    </>
)
}

export default NotFound