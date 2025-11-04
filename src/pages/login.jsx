import { Button, Form, Input, Row, Col, Divider, message, notification } from 'antd';
import { Link } from 'react-router-dom'
import { ArrowRightOutlined } from '@ant-design/icons';
import { loginAPI } from '../services/api.service';
import { useContext, useState } from 'react';
import { useNavigate } from "react-router";
import { AuthContext } from '../components/context/auth.context';
const LoginPage = () => {
    let navigate = new useNavigate()
    const { setUser } = useContext(AuthContext)
    const [form] = Form.useForm()
    const [loading, setLoading] = useState(false)
    const onFinish = async (values) => {
        setLoading(true)
        const res = await loginAPI(values.email, values.password)
        if (res?.data) {
            message.success("Đăng nhập thành công")
            setUser(res.data.user)
            localStorage.setItem("access_token", res.data.access_token)
            navigate("/")

        } else {
            notification.error({
                message: "Login",
                description: JSON.stringify(res.message)
            })
        }
        setLoading(false)
    };

    return (
        <Row style={{ justifyContent: "center", marginTop: "30px" }}>
            <Col xs={24} md={16} lg={8}>
                <fieldset style={{
                    border: "1px solid #eeeeeeff",
                    borderRadius: "8px",
                    padding: "30px 20px",
                    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                    backgroundClip: "#f9f9f9"

                }}>
                    <legend>Đăng nhập</legend>
                    <Form
                        name="basic"
                        form={form}

                        initialValues={{ remember: true }}
                        layout="vertical"
                        onFinish={onFinish}
                        //onFinishFailed={onFinishFailed}
                        autoComplete="off"
                    >
                        <Form.Item
                            label="Email"
                            name="email"
                            rules={[{ required: true, message: 'Please input your email!' }]}
                        >
                            <Input />
                        </Form.Item>

                        <Form.Item
                            label="Password"
                            name="password"
                            rules={[{ required: true, message: 'Please input your password!' }]}
                        >
                            <Input.Password />
                        </Form.Item>






                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <Form.Item label={null} >
                                <Button type="primary" htmlType="submit" loading={loading}>
                                    Login
                                </Button>
                            </Form.Item>
                            <span><Link to="/">Go to homepage<ArrowRightOutlined /></Link></span>
                        </div>
                    </Form>
                    <Divider />
                    <div style={{ textAlign: "center" }}>
                        <span>Chưa có tài khoản?<Link to="/register">Đăng kí tại đây</Link></span>
                    </div>
                </fieldset>

            </Col>
        </Row>

    )
}
export default LoginPage