import { Drawer } from "antd"

const BookDrawerInfo = (props) => {
    const { isDrawerOpen, setIsDrawerOpen, bookInfoData, setBookInfoData } = props
    console.log(bookInfoData);
    return (
        <Drawer
            width={"40vw"}
            title="Basic Drawer"
            closable={{ 'aria-label': 'Close Button' }}
            onClose={() => { 
                setIsDrawerOpen(false)
                setBookInfoData(null)

             }}
            open={isDrawerOpen}
        >
            {bookInfoData? 
                <>
                    <p>Id: {bookInfoData._id}</p>
                    <p>Tiêu đề: {bookInfoData.mainText}</p>
                    <p>Tác giả: {bookInfoData.author}</p>
                    <p>Thể loại: {bookInfoData.category}</p>
                    <p>Giá tiền: {bookInfoData.price}</p>
                    <p>Số lượng: {bookInfoData.quantity}</p>
                    <p>Đã bán: {bookInfoData.sold}</p>
                    <p>Thumbnail:</p>
                    <div style={{width: "150px", height: "100px", marginTop: "10px", border: "1px solid #ccc"}}>
                        <img style={{ height: "100%", width: "100%", objectFit: "contain" }}
                            src={`${import.meta.env.VITE_BACKEND_URL}/images/book/${bookInfoData.thumbnail}`} alt="" />
                    </div>

                </>
                :
                <p>Không có dữ liệu</p>
            }



        </Drawer>
    )
}
export default BookDrawerInfo;