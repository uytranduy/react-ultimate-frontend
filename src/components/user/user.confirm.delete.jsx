import { message, notification, Popconfirm } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import { deleteUserAPI } from '../../services/api.service';
const ConfirmDeleteUser = (props) => {
    const { dataDelete, setDataDelete, loadUser } = props
    const cancel = e => {
        console.log(e);
        message.error('Click on No');
    };
    const deleteUser = async () => {
        if (dataDelete?._id) {
            const res = await deleteUserAPI(dataDelete._id);
            if (res.data) {
                notification.success({
                    message: "Delete User",
                    description: "Delete user successfully"
                })
                setDataDelete(null)
                await loadUser()
            } else {
                notification.error({
                    message: "Error",
                    description: JSON.stringify(res.message)
                })
            }
        }

    }
    return (
        <Popconfirm
            title="Delete the task"
            description="Are you sure to delete this task?"
            onConfirm={() => { deleteUser() }}
            onCancel={cancel}
            okText="Yes"
            cancelText="No"
            placement='left'
        >
            <DeleteOutlined style={{cursor: "pointer", color: "red" }} />
        </Popconfirm>
    )
}

export default ConfirmDeleteUser