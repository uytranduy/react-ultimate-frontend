import { useState } from "react"
import BookTable from "../components/book/book.table"
import { fetchBookAPI } from "../services/api.service"

const BookPage = () => {
    const [bookData, setBookData] = useState([])
    const [current, setCurrent] = useState(1)
    const [pageSize, setPageSize] = useState(5)
    const [total, setTotal] = useState()
    const loadBook = async ()=> {
        const res = await fetchBookAPI(current, pageSize)
        if(res?.data){
            setBookData(res.data.result)
            setCurrent(res.data.meta.current)
            setPageSize(res.data.meta.pageSize)
            setTotal(res.data.meta.total)
        }
    }
    return (
        <>
            <BookTable
            bookData={bookData}
            loadBook={loadBook}
            
            current={current}
            setCurrent={setCurrent}
            pageSize={pageSize}
            setPageSize={setPageSize}
            total={total}
            setTotal={setTotal} />
        </>
    )
}
export default BookPage