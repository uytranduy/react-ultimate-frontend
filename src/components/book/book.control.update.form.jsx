import { Input, InputNumber, Modal, notification, Select } from "antd"
import { useEffect, useState } from "react";
import { updateBookAPI, uploadFileAPI } from "../../services/api.service";

const UpdateBookForm = (props) => {
  const { Option } = Select
  const { isUpdateModalOpen, setIsUpdateModalOpen, dataToUpdate, setDataToUpdate, loadBook } = props
  const [_id, set_it] = useState();
  const [mainText, setMainText] = useState();
  const [author, setAuthor] = useState();
  const [price, setPrice] = useState();
  const [quantity, setQuantity] = useState();
  const [category, setCategory] = useState();
  const [thumbnail, setThumbnail] = useState();

  //upload file
  const [selectedFile, setSelectedFile] = useState(null)
  const [preview, setPreview] = useState(null)
  useEffect(() => {
    if (dataToUpdate) {
      console.log(dataToUpdate)
      set_it(dataToUpdate._id)
      setMainText(dataToUpdate.mainText)
      setAuthor(dataToUpdate.author)
      setPrice(dataToUpdate.price)
      setQuantity(dataToUpdate.quantity)
      setCategory(dataToUpdate.category)
      setThumbnail(dataToUpdate.thumbnail)
      setPreview(`${import.meta.env.VITE_BACKEND_URL}/images/book/${dataToUpdate.thumbnail}`)

    }
  }, [dataToUpdate])
  const handleOk = () => {
      handleUpdateBook();

  };
  const handleCancel = () => {
    setIsUpdateModalOpen(false);
    setDataToUpdate(null)
  };
  const selectAfter = (
    <Select defaultValue="USD" style={{ width: 60 }}>
      <Option value="USD">$</Option>
      <Option value="EUR">€</Option>
      <Option value="GBP">£</Option>
      <Option value="CNY">¥</Option>
      <Option value="VND">đ</Option>
    </Select>
  );

  useEffect(() => {
    if (!selectedFile) {
      setPreview(undefined)
      return
    }

    const objectUrl = URL.createObjectURL(selectedFile)
    setPreview(objectUrl)
    handleUploadFile();
    // free memory when ever this component is unmounted
    return () => URL.revokeObjectURL(objectUrl)
  }, [selectedFile])

  const onSelectFile = e => {
    if (!e.target.files || e.target.files.length === 0) {
      return
    }

    // I've kept this example simple by using the first image instead of multiple
    setSelectedFile(e.target.files[0])
  }
  const handleUploadFile = async () => {
    const res = await uploadFileAPI(selectedFile, "book")
    if (res.data) {
      const img = res.data.fileUploaded
      setThumbnail(img);
    } else {
      notification.error({
        message: "Error",
        description: JSON.stringify(res.message)
      })
    }
  }
  const handleUpdateBook = async () => {
    const res = await updateBookAPI(_id, mainText, author, price, quantity, category, thumbnail);
    if (res.data) {
      notification.success({
        message: "Create Book",
        description: "Create book successfully"
      })
      await loadBook();
      handleCancel();
    } else {
      notification.error({
        message: "Error",
        description: JSON.stringify(res.message?.message)
      })
    }
  }
  return (
    <>
      <Modal
        title="Basic Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isUpdateModalOpen}
        maskClosable={false}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="SAVE">

        <div className="user-form" style={{
          gap: "15px",
          marginBottom: "20px",
        }}>
          <div>
            <label htmlFor="">Id</label>
            <Input onChange={(event) => setMainText(event.target.value)} value={_id} disabled></Input>
          </div>
          <div>
            <label htmlFor="">Tiêu đề</label>
            <Input onChange={(event) => setMainText(event.target.value)} value={mainText}></Input>
          </div>
          <div>
            <label htmlFor="">Tác giả</label>
            <Input onChange={(event) => setAuthor(event.target.value)} value={author}></Input>
          </div>
          <div>
            <label>Giá tiền</label>
            <InputNumber addonAfter={selectAfter} onChange={(event) => setPrice(event)} value={price} />
          </div>
          <div>
            <label htmlFor="">Số lượng</label>
            <Input onChange={(event) => setQuantity(+event.target.value)} value={quantity}></Input>
          </div>
          <div>
            <label htmlFor="">Thể loại</label>
            <Select
              value={category}
              style={{ width: "100%" }}
              onChange={(event) => {
                console.log(event)
                setCategory(event)
              }}
              options={[
                { value: 'Arts', label: 'Arts' },
                { value: 'Business', label: 'Business' },
                { value: 'Comics', label: 'Comics' },

                { value: 'Cooking', label: 'Cooking' },
                { value: 'Entertainment', label: 'Entertainment' },
                { value: 'History', label: 'History' },

                { value: 'Music', label: 'Music' },
                { value: 'Sports', label: 'Sports' },
                { value: 'Teen', label: 'Teen' },
                { value: 'Travel', label: 'Travel' },

              ]}

            />

          </div>
          <div>
            <label htmlFor="">Ảnh thumbnail</label><br />
            <label htmlFor="uploadImage"
              style={{
                backgroundColor: "orange",
                color: "white",
                borderRadius: "5px",
                padding: "5px 8px",
                marginTop: "10px"
              }}>Upload</label>
            <input type='file' hidden id='uploadImage'
              onChange={(event) => {
                onSelectFile(event)
              }}
              onClick={(event) => event.target.value = null} ></input>
            {preview &&
              <>
                <div style={{ width: "150px", height: "100px", marginTop: "10px", border: "1px solid #ccc" }}>
                  <img style={{ height: "100%", width: "100%", objectFit: "contain" }}
                    src={preview} />
                </div>
              </>
            }
          </div>
        </div>

      </Modal>
    </>
  )
}
export default UpdateBookForm