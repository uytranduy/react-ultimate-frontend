import { Input, Button, Form, notification, Row, Col,Divider } from "antd"
import { registerUserAPI } from "../services/api.service";
import { useNavigate } from "react-router";
import { Link} from 'react-router-dom'
const RegisterPage = () => {
    let navigate = useNavigate();
    const onFinish = async (values) => {
        console.log('Success:', values);

        const res = await registerUserAPI(values.fullname, values.email, values.password, values.phone)
        if (res?.data) {
            notification.success({
                message: "Register user",
                description: "Register user successfully"
            })
            navigate("/login")
        } else {
            notification.error({
                message: "Register user",
                description: JSON.stringify(res.message)
            })
        }
    }
    const [form] = Form.useForm()
    return (



        <Form
            name="basic"
            form={form}
            style={{
                margin: "50px 0"
            }}
            initialValues={{ remember: true }}
            layout="vertical"
            onFinish={onFinish}
            //onFinishFailed={onFinishFailed}
            autoComplete="off"
        >
            <h3 style={{textAlign: "center"}}>Đăng kí tài khoản</h3>
            <Row style={{ justifyContent: "center" }}>
                <Col xs={24} md={8}>
                    <Form.Item
                        label="Full Name"
                        name="fullname"
                        rules={[{ required: true, message: 'Please input your username!' }]}
                    >
                        <Input />
                    </Form.Item>
                </Col>
            </Row>
            <Row style={{ justifyContent: "center" }}>
                <Col xs={24} md={8}>
                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[{ required: true, message: 'Please input your email!' }]}
                    >
                        <Input />
                    </Form.Item>
                </Col>
            </Row>


            <Row style={{ justifyContent: "center" }}>
                <Col xs={24} md={8}>
                    <Form.Item
                        label="Password"
                        name="password"
                        rules={[{ required: true, message: 'Please input your password!' }]}
                    >
                        <Input.Password />
                    </Form.Item>
                </Col>
            </Row>

            <Row style={{ justifyContent: "center" }}>
                <Col xs={24} md={8}>
                    <Form.Item
                        label="Phone number"
                        name="phone"
                        rules={[{
                            required: true,
                            pattern: new RegExp(/\d+/g),
                            message: "Wrong format!"
                        }]}
                    >
                        <Input />
                    </Form.Item>
                </Col>
            </Row>


            <Row style={{ justifyContent: "center" }}>
                <Col xs={24} md={8}>
                    <Form.Item label={null}>
                        <Button type="primary" htmlType="submit">
                            Register
                        </Button>
                        <Divider/>
                    </Form.Item>
                    <span>Đã có tài khoản?<Link to="/login">Đăng nhập tại đây</Link></span>
                </Col>
            </Row>


        </Form>

    )
}
export default RegisterPage