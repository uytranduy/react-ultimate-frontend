import { useContext } from "react"
import { AuthContext } from "../components/context/auth.context"
import { Button, Result } from "antd"
import { Link } from "react-router-dom"

const PrivateRoute = (props) => {
    { props.children }
    const { user } = useContext(AuthContext)
    if (user?.id) {
        return (
            <>
                {props.children}
            </>
        )
    }
    return (
        <>
        <Result
            status="500"
            title="Unauthorize!"
            subTitle="Bạn không có quyền truy cập"
            extra={<Button type="primary"> <Link to='/'>Go back Home</Link></Button>}
        />
        </>
    )
}
export default PrivateRoute