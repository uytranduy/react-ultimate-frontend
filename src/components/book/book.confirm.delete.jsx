import { message, notification, Popconfirm } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import { deleteBookAPI } from '../../services/api.service';
const ConfirmDeleteBook = (props) => {
    const { dataToDelete, setDataToDelete, loadBook } = props
    const cancel = e => {
        console.log(e);
        message.error('Click on No');
    };
    const deleteBook = async () => {
        console.log(dataToDelete)
        if (dataToDelete?._id) {
            const res = await deleteBookAPI(dataToDelete._id);
            if (res.data) {
                notification.success({
                    message: "Delete Book",
                    description: "Delete book successfully"
                })
                setDataToDelete(null)
                await loadBook()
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
            title="Delete the book"
            description="Are you sure to delete this book?"
            onConfirm={() => { deleteBook() }}
            onCancel={cancel}
            okText="Yes"
            cancelText="No"
            placement='left'
        >
            <DeleteOutlined style={{cursor: "pointer", color: "red" }} />
        </Popconfirm>
    )
}

export default ConfirmDeleteBook