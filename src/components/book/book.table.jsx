
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Space, Table, Tag } from 'antd';
import { useEffect, useState } from 'react';
import BookDrawerInfo from './book.Drawer.Info';
import AddBookForm from './book.control.create.from';
import AddBookFormUC from './book.uncontrol.create.form';
import UpdateBookForm from './book.control.update.form';
import UpdateBookFormUC from './book.uncontrol.update.form';
import ConfirmDeleteBook from './book.confirm.delete';
const BookTable = (props) => {
    const { bookData, loadBook, current, setCurrent, pageSize, setPageSize, total, setTotal } = props

    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [bookInfoData, setBookInfoData] = useState();
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [dataToUpdate, setDataToUpdate] = useState(null);
    const [dataToDelete, setDataToDelete] = useState(null);
    const [loadingTable, setLoadingTable] = useState(false)
    const onChange = (pagination, filters, sorter, extra) => {
        console.log(pagination)
        if (pagination?.current) {
            if (+current !== +pagination.current) {
                setCurrent(+pagination.current)
            }
        }
        if (pagination?.pageSize) {
            if (+pageSize !== +pagination.pageSize) {
                setPageSize(+pagination.pageSize)
            }
        }
    }
    useEffect(() => {
         const fetchData = async () => {
            setLoadingTable(true)
            await loadBook()
            setLoadingTable(false)
        }
        fetchData()
    }, [current, pageSize])
    const columns = [
        {
            title: 'STT',
            dataIndex: 'stt',
            render: (_, record, index) => {
                return (
                    <>{index + 1 + (current - 1) * pageSize}</>
                )
            },
        },
        {
            title: 'Id',
            dataIndex: '_id',
            render: (text, record) => {
                return (
                    <>
                        <a href="#" onClick={() => {
                            setBookInfoData(record);
                            setIsDrawerOpen(true);
                        }}>{text}</a>
                    </>
                )
            }
        },
        {
            title: 'Tiêu đề',
            dataIndex: 'mainText',
        },
        {
            title: 'Giá tiền',
            dataIndex: 'price',
            render: (text, record) => {
                return (

                    <span >{(+text).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")} <ins>đ</ins> </span>

                )
            },
        },
        {
            title: 'Số lượng',
            dataIndex: 'quantity',
        },
        {
            title: 'Tác giả',
            dataIndex: 'author',
        },
        {
            title: 'Action',
            dataIndex: 'action',
            render: (_, record) => {
                return (
                    <>
                        <EditOutlined style={{ cursor: "pointer", margin: "0 10px", color: "orange" }}
                            onClick={() => {
                                setDataToUpdate(record)
                                setIsUpdateModalOpen(true)
                            }} />
                        <div onClick={() => {
                            setDataToDelete(record)
                        }}><ConfirmDeleteBook
                                onClick={() => {
                                    setDataToDelete(record)
                                }}
                                dataToDelete={dataToDelete}
                                setDataToDelete={setDataToDelete}
                                loadBook={loadBook}
                            /></div>


                    </>
                )
            }
        },
    ];
    return (
        <>
            {/* <AddBookForm 
            loadBook={loadBook} /> */}
            <AddBookFormUC
                loadBook={loadBook} />
            <Table style={{ margin: "10px" }}
                columns={columns}
                dataSource={bookData}
                rowKey={"_id"}
                pagination={{
                    current: current,
                    pageSize: pageSize,
                    showSizeChanger: true,
                    total: total,
                }}
                loading={loadingTable}
                onChange={onChange}
            />
            <BookDrawerInfo
                isDrawerOpen={isDrawerOpen}
                setIsDrawerOpen={setIsDrawerOpen}
                bookInfoData={bookInfoData}
                setBookInfoData={setBookInfoData} />
            {/* <UpdateBookForm
                isUpdateModalOpen={isUpdateModalOpen}
                setIsUpdateModalOpen={setIsUpdateModalOpen}
                dataToUpdate={dataToUpdate}
                setDataToUpdate={setDataToUpdate}
                loadBook={loadBook} /> */}
            <UpdateBookFormUC
                isUpdateModalOpen={isUpdateModalOpen}
                setIsUpdateModalOpen={setIsUpdateModalOpen}
                dataToUpdate={dataToUpdate}
                setDataToUpdate={setDataToUpdate}
                loadBook={loadBook} />

        </>
    )
}
export default BookTable 