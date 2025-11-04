
import { Input, Button, notification, Modal } from "antd"
import { useState } from "react"
import { createUserAPI } from "../../services/api.service";
const UserForm = (props) => {
    const { loadUser } = props
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false)

    const openModel = () => {
        setIsModalOpen(true)
    }

    const resetAndCancelModal = () => {
        setIsModalOpen(false)
        setFullName("")
        setEmail("")
        setPassword("")
        setPhone("")
    }


    const handleSubmit = async () => {
        const res = await createUserAPI(fullName, email, password, phone)
        if (res.data) {
            notification.success({
                message: "Create User",
                description: "create user success"
            })
            resetAndCancelModal()
            await loadUser()
        } else {
            notification.error({
                message: "Error",
                description: JSON.stringify(res.message)
            })
        }

    }

    return (
        <>
            <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignContent: "center",
                marginBottom: "20px"
            }}>
                <div><h4>User Table</h4></div>
                <div style={{ marginTop: "10px" }}>
                    <Button type="primary"
                        onClick={() => {
                            openModel()

                        }}>Create User</Button>
                </div>
            </div>

            <Modal
                title="Create User"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isModalOpen}
                onOk={() => { handleSubmit() }}
                onCancel={() => { resetAndCancelModal()}}
                maskClosable={false}
                okText={"CREATE"}
            >
                <div className="user-form" style={{
                    gap: "15px",
                    marginBottom: "20px"
                }}>
                    <div>
                        <label htmlFor="">Full name</label>
                        <Input
                            value={fullName}
                            onChange={(event) => { setFullName(event.target.value) }} />
                    </div>
                    <div>
                        <label htmlFor="">Email</label>
                        <Input
                            value={email}
                            onChange={(event) => { setEmail(event.target.value) }} />
                    </div>
                    <div>
                        <label htmlFor="">Password</label>
                        <Input.Password
                            value={password}
                            onChange={(event) => { setPassword(event.target.value) }} />
                    </div>
                    <div>
                        <label htmlFor="">Phone</label>
                        <Input
                            value={phone}
                            onChange={(event) => { setPhone(event.target.value) }} />
                    </div>
                </div>
            </Modal>
        </>

    )
}
export default UserForm