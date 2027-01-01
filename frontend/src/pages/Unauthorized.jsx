import { Link } from "react-router-dom"
import { Container,Button } from "react-bootstrap"

const Unauthorized = () => {
  return (
    <>
    
    <Container>
        <h1>403</h1>

        <h2>Access Denied</h2>

        <p>You Not Have Permission to access this page</p>

        <Button as={Link} to="/">Back TO Home</Button>
    </Container>
    
    </>
  )
}

export default Unauthorized