import { Table } from 'antd';
import { useEffect, useState } from 'react';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import UpdateUserModal from './user.update.form';
import ViewUserInfo from './user.info.drawer';
import ConfirmDeleteUser from './user.confirm.delete';
const UserTable = (props) => {
    //load user table
    const { userData, loadUser, current, setCurrent, pageSize, setPageSize, total, setTotal } = props;
    //update user
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false)
    const [dataUpdate, setDataUpdate] = useState(null)
    //show user info
    const [isUserInfoDrawerOpen, setIsUserInfoDrawerOpen] = useState(false)
    const [dataUserInfo, setDataUserInfo] = useState(null)
    //delete user
    const [dataDelete, setDataDelete] = useState(null)
    const openModel = () => {
        setIsUpdateModalOpen(true)
    }

    const onChange = (pagination, filters, sorter, extra) => {
        if (pagination?.current) {
            if (+pagination.current !== +current) {
                setCurrent(+pagination.current)
            }
        }
        if (pagination?.pageSize) {
            if (+pagination.pageSize !== +pageSize) {
                setPageSize(pagination.pageSize)
            }
        }

    };

    const columns = [
        {
            title: "STT",
            dataIndex: 'stt',
            render: (_, record, index) => {
                return (
                    <>{index + 1 + (current - 1) * pageSize}</>
                )
            }
        },
        {
            title: 'ID',
            dataIndex: '_id',
            render: (text, record) => {
                return (
                    <div onClick={() => {
                        setIsUserInfoDrawerOpen(true)
                        setDataUserInfo(record)
                    }}><a href="#">{text}</a></div>
                )
            }
        },
        {
            title: 'Full Name',
            dataIndex: 'fullName',

        },
        {
            title: 'Email',
            dataIndex: 'email',
        },
        {
            title: 'Action',
            key: 'action',
            render: (_, record) => {
                return (
                    <div style={{ gap: "10px", display: "flex" }}>
                        <EditOutlined style={{ cursor: "pointer", margin: "0 10px", color: "orange" }}
                            onClick={() => {
                                openModel()
                                setDataUpdate(record)
                            }} />
                        <div onClick={() => { { setDataDelete(record) } }}>
                            <ConfirmDeleteUser
                                dataDelete={dataDelete}
                                setDataDelete={setDataDelete}
                                loadUser={loadUser} />
                        </div>


                    </div>
                )
            },
        },

    ];
    useEffect(() => {
        loadUser()
    }, [current, pageSize]);

    return (
        <div style={{ marginBottom: "50px" }}>
            <Table columns={columns}
                dataSource={userData}
                rowKey={"_id"}
                pagination={
                    {
                        current: current,
                        pageSize: pageSize,
                        showSizeChanger: true,
                        total: total,
                        showTotal: (total, range) => { return (<div> {range[0]}-{range[1]} trên {total} rows</div>) },

                    }}
                onChange={onChange}
            />
            <UpdateUserModal
                isUpdateModalOpen={isUpdateModalOpen}
                setIsUpdateModalOpen={setIsUpdateModalOpen}
                dataUpdate={dataUpdate}
                setDataUpdate={setDataUpdate}
                loadUser={loadUser}
            />
            <ViewUserInfo
                isUserInfoDrawerOpen={isUserInfoDrawerOpen}
                setIsUserInfoDrawerOpen={setIsUserInfoDrawerOpen}
                dataUserInfo={dataUserInfo}
                setDataUserInfo={setDataUserInfo}
                loadUser={loadUser}
            />
        </div>
    )
}
export default UserTable