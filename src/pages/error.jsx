import { useRouteError } from "react-router-dom";
import { Link } from "react-router-dom";
import { Button, Result } from 'antd';
const ErrorPage = () => {
    const error = useRouteError();
    console.error(error);
    return (
        <Result
            status="500"
            title="Oops!"
            subTitle={error.statusText || error.message}
            extra={<Button type="primary"> <Link to='/'>Go back Home</Link></Button>}
        />
    );
}
export default ErrorPage