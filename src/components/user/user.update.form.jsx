
import { Input, Button, notification, Modal } from "antd"
import { useEffect, useState } from "react"
import { updateUserAPI } from "../../services/api.service";
const UpdateUserModal = (props) => {
    const { isUpdateModalOpen, setIsUpdateModalOpen, dataUpdate, setDataUpdate, loadUser } = props
    const [id, setId] = useState("");
    const [fullName, setFullName] = useState("");
    const [phone, setPhone] = useState("");

    const renderDataUpdate = () => {
        if (dataUpdate) {
            setId(dataUpdate._id)
            setFullName(dataUpdate.fullName)
            setPhone(dataUpdate.phone)
        }

    }
    useEffect(() => {
        renderDataUpdate()
    }, [dataUpdate])

    const resetAndCancelModal = () => {
        setIsUpdateModalOpen(false)
        setFullName("")
        setId("")
        setPhone("")
        setDataUpdate(null)
    }


    const handleSubmit = async () => {
        const res = await updateUserAPI(id, fullName, phone)
        if (res.data) {
            notification.success({
                message: "Update User",
                description: "Update user successfully"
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
            <Modal
                title="Update User"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isUpdateModalOpen}
                onOk={() => { handleSubmit() }}
                onCancel={() => { resetAndCancelModal() }}
                maskClosable={false}
                okText={"SAVE"}
            >
                <div className="user-form" style={{
                    gap: "15px",
                    marginBottom: "20px"
                }}>
                    <div>
                        <label htmlFor="">ID</label>
                        <Input
                            value={id}
                            disabled />
                    </div>
                    <div>
                        <label htmlFor="">Full name</label>
                        <Input
                            value={fullName}
                            onChange={(event) => { setFullName(event.target.value) }} />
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
export default UpdateUserModal