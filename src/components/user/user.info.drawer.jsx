import { Drawer, notification, Button } from 'antd';
import { useEffect, useState } from 'react';
import { updateUserAvatarAPI, uploadFileAPI } from '../../services/api.service';
const ViewUserInfo = (props) => {
    const { isUserInfoDrawerOpen, setIsUserInfoDrawerOpen,
        dataUserInfo, setDataUserInfo, loadUser
    } = props
    console.log(dataUserInfo)
    console.log(typeof dataUserInfo)
    const [id, setId] = useState("");
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    //upload file
    const [selectedFile, setSelectedFile] = useState(null)
    const [preview, setPreview] = useState(null)



    const closeUserInfoDrawer = () => {
        setIsUserInfoDrawerOpen(false)
        setDataUserInfo(false)
    }
    useEffect(() => {
        if (dataUserInfo) {
            setId(dataUserInfo._id)
            setFullName(dataUserInfo.fullName)
            setEmail(dataUserInfo.email)
            setPhone(dataUserInfo.phone)
        }
    }, [dataUserInfo])

    useEffect(() => {
        if (!selectedFile) {
            setPreview(undefined)
            return
        }

        const objectUrl = URL.createObjectURL(selectedFile)
        setPreview(objectUrl)

        // free memory when ever this component is unmounted
        return () => URL.revokeObjectURL(objectUrl)
    }, [selectedFile])

    const onSelectFile = e => {
        if (!e.target.files || e.target.files.length === 0) {
            return
        }

        // I've kept this example simple by using the first image instead of multiple
        setSelectedFile(e.target.files[0])
    }

    const handleUpdateAvatarFile = async () => {
        const res = await uploadFileAPI(selectedFile, "avatar")
        if (res.data) {
            const newAvatar = res.data.fileUploaded
            const respond = await updateUserAvatarAPI(dataUserInfo._id, dataUserInfo.fullName, dataUserInfo.phone, newAvatar)
            if (respond.data) {
                notification.success({
                    message: "Update User Avatar",
                    description: "Update successfully"
                })
                setPreview(null)
                setSelectedFile(null)
                setIsUserInfoDrawerOpen(false)
                await loadUser()
            } else {
                notification.error({
                    message: "Error",
                    description: JSON.stringify(res.message)
                })

            }

        } else {
            notification.error({
                message: "Error",
                description: JSON.stringify(res.message)
            })
        }
    }
    return (
        <Drawer
            width={"40vw"}
            title="Detail User Information"
            closable={{ 'aria-label': 'Close Button' }}
            onClose={closeUserInfoDrawer}
            open={isUserInfoDrawerOpen}
        >
            <div style={{ gap: "15px" }}>
                <p>ID: {id}</p>
                <p>Full name: {fullName}</p>
                <p>Email: {email}</p>
                <p>Phone number: {phone}</p>
                <p>Avatar:</p>
                {dataUserInfo &&
                    <div style={{ display: "block" }}>

                        <div style={{ width: "150px", height: "100px", marginTop: "10px", border: "1px solid #ccc" }}>
                            <img style={{ height: "100%", width: "100%", objectFit: "contain" }}
                                src={`${import.meta.env.VITE_BACKEND_URL}/images/avatar/${dataUserInfo.avatar}`} />
                            <label htmlFor="updateAvatar"
                                style={{
                                    backgroundColor: "orange",
                                    color: "white",
                                    borderRadius: "5px",
                                    padding: "5px 8px",
                                    marginLeft: "10px",
                                    marginTop: "10px"
                                }}>Update Avatar</label>
                            <input type='file' hidden id='updateAvatar' onChange={(event) => { onSelectFile(event) }}></input>
                            {preview &&
                                <>
                                    <div style={{ width: "150px", height: "100px", marginTop: "10px", border: "1px solid #ccc" }}>
                                        <img style={{ height: "100%", width: "100%", objectFit: "contain" }}
                                            src={preview} />
                                    </div>
                                    <Button type="primary" onClick={() => { handleUpdateAvatarFile() }} >SAVE</Button>
                                </>
                            }
                        </div>

                    </div>
                }

            </div>
        </Drawer>
    )

}
export default ViewUserInfo