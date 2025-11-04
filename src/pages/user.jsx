import { useState } from "react";
import UserForm from "../components/user/user.form"
import UserTable from "../components/user/user.table"
import { fetchUserAPI } from '../services/api.service';

const UserPage = () => {
    const [userData, setUserData] = useState()
    const [current, setCurrent] = useState(1)
    const [pageSize, setPageSize] = useState(10)
    const [total, setTotal] = useState(99)
    const loadUser = async () => {
        const res = await fetchUserAPI(current, pageSize)
        setUserData(res.data.result)
        setCurrent(res.data.meta.current)
        setPageSize(res.data.meta.pageSize)
        setTotal(res.data.meta.total)
    }
    return (
        <>
            <UserForm
                loadUser={loadUser} />
            <UserTable
                userData={userData}
                loadUser={loadUser}
                
                current={current}
                setCurrent={setCurrent}
                pageSize={pageSize}
                setPageSize={setPageSize}
                total={total}
                setTotal={setTotal} />
        </>
    )
}
export default UserPage