import { useEffect, useState } from "react"
import api from "../../services/api"
import { Alert, Button ,Table,Container} from "react-bootstrap"


const ManageUsers = () => {

    const [users,setUsers]=useState([])
    const [error,setError]=useState("")

    const getUsers=async () => {
        try {
            const response=await api.get("/admin/users")

            setUsers(response.data.users)
        } catch (error) {
            setError("Failed To Load Users")
        }
    }

    useEffect(()=>{
        getUsers()
    },[])

    const changeStatus=async (user) => {
        setError("")

        try {
            await api.put(`/admin/users/status/${user._id}`,{
                isActive :!user.isActive
            })

            getUsers()
        } catch (error) {
            setError(error.response?.data?.message || "Failed To Update Status")
        }
    }


    return (
        <>

            <Container className="py-4">

                <h2 className="mb-3">Manage Users</h2>

                {error && <Alert variant="danger">{error}</Alert>}

                <Table responsive bordered hover className="align-middle">

                    <thead className="table-light">
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map((user)=>(
                            <tr key={user._id}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.phone}</td>
                                <td>{user.role}</td>
                                <td>
                                    {user.isActive ? "Active" : "Blocked"}
                                </td>
                                <td>
                                    {user.role !== "admin" &&(
                                        <Button size="sm" onClick={()=>changeStatus(user)}>
                                            {user.isActive ? "Block" :"UnBlock"}
                                        </Button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>

                </Table>

            </Container>

        </>
    )
}

export default ManageUsers