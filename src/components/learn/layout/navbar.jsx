import { Link, useLocation, useNavigate } from 'react-router-dom'
import { UsergroupAddOutlined, HomeOutlined, AuditOutlined, AliwangwangOutlined, LoginOutlined } from '@ant-design/icons';
import { Menu, message } from 'antd';
import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/auth.context';
import { logoutAPI } from '../../../services/api.service';

const Navbar = () => {
    let location = useLocation();
    const userData = useContext(AuthContext)
    let navigate = new useNavigate()

    useEffect(() => {
        if (location?.pathname) {
            const allRoutes = ["users", "books"];
            const currentRoute = allRoutes.find(item => `/${item}` === location.pathname)
            if (currentRoute) {
                setCurrent(currentRoute);
            } else {
                setCurrent("home");
            }
        }
    }, [location])


    const handleLogout = async () => {
        const res = await logoutAPI()
        if (res?.data) {
            message.success("Logout thành công")
            localStorage.removeItem("access_token")
            userData.setUser({
                email: "",
                phone: "",
                fullName: "",
                role: "",
                avatar: "",
                id: ""
            })
            navigate("/")

        }
    }
    const items = [
        {
            label: <Link to="/">Home</Link>,
            key: 'home',
            icon: <HomeOutlined />,
        },
        {
            label: <Link to="/users">Users</Link>,
            key: 'userData',
            icon: <UsergroupAddOutlined />,
        },
        {
            label: <Link to="/books">Books</Link>,
            key: 'book',
            icon: <AuditOutlined />,

        },
        ...(userData.user.id === "" ? [{
            label: <Link to="/login">Login</Link>,
            key: 'login',
            icon: <LoginOutlined />,
        },] : []),

        ...(userData.user.id !== "" ? [{
            label: `Welcome ${userData.user.fullName}`,
            key: 'SubMenu',
            icon: <AliwangwangOutlined />,
            children: [
                {
                    label: <span onClick={() => { handleLogout() }}>Logout</span>,
                    key: 'log out',
                },
            ],
        },] : []),

    ];
    const [current, setCurrent] = useState('');
    const onClick = e => {
        console.log('click ', e);
        setCurrent(e.key);
    };
    return (
        <Menu onClick={onClick} selectedKeys={[current]} mode="horizontal" items={items} />
    )
}
export default Navbar