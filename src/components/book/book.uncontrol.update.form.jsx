import { Form, Input, InputNumber, Modal, notification, Select } from "antd";
import { useEffect, useState } from "react";
import { updateBookAPI, uploadFileAPI } from "../../services/api.service";

const UpdateBookFormUC = (props) => {
  const { Option } = Select
  const { isUpdateModalOpen, setIsUpdateModalOpen, dataToUpdate, setDataToUpdate, loadBook } = props
  const [form] = Form.useForm()


  const [thumbnail, setThumbnail] = useState();

  //upload file
  const [selectedFile, setSelectedFile] = useState(null)
  const [preview, setPreview] = useState(null)



  useEffect(() => {
    if (dataToUpdate) {
      form.setFieldsValue({
        _id: dataToUpdate._id,
        mainText: dataToUpdate.mainText,
        author: dataToUpdate.author,
        price: dataToUpdate.price,
        quantity: dataToUpdate.quantity,
        category: dataToUpdate.category

      })
      setThumbnail(dataToUpdate.thumbnail)
      setPreview(`${import.meta.env.VITE_BACKEND_URL}/images/book/${dataToUpdate.thumbnail}`)
    }



  }, [dataToUpdate])
  const handlOk = () => {
    form.submit()

  }
  const handleCancel = () => {
    setIsUpdateModalOpen(false);
    form.resetFields();
    setPreview(null)
    setDataToUpdate(null)
  };
  const onFinish = (values) => {
    console.log(values)
    if (thumbnail && values) {
      handleUpdateBook(values)
    }
  }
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
  const handleUpdateBook = async (values) => {
    const res = await updateBookAPI(values._id, values.mainText, values.author, values.price, values.quantity, values.category, thumbnail);
    if (res.data) {
      notification.success({
        message: "Update Book",
        description: "Update book successfully"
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
        onOk={handlOk}
        onCancel={handleCancel}
      >
        <Form
          form={form}
          name="control-hooks"
          onFinish={onFinish}
          style={{ maxWidth: 600 }}
          layout="vertical"
        >
          <Form.Item name="_id" label="ID">
            <Input disabled />
          </Form.Item>
          <Form.Item name="mainText" label="Tiêu đề"
            rules={[{
              required: true,
              message: 'Tiêu đề không được để trống'

            }]}>
            <Input />
          </Form.Item>
          <Form.Item name="author" label="Tác giả"
            rules={[{
              required: true,
              message: 'Tác giả không được để trống!'

            }]}>
            <Input />
          </Form.Item>

          <Form.Item name="price" label="Giá tiền"
            rules={[{
              required: true,
              message: 'Giá tiền không được để trống!'

            }]}>
            <InputNumber addonAfter={selectAfter} style={{ width: "100%" }} />
          </Form.Item>
          <Form.Item name="quantity" label="Số lượng"
            rules={[{
              required: true,
              message: 'Số lượng không được để trống!'

            }]}>
            <Input />
          </Form.Item>
          <Form.Item name="category" label="Thể loại"
            rules={[{
              required: true,
              message: 'Thể loại không được để trống!'

            }]}>
            <Select
              style={{ width: "100%" }}
              onChange={(event) => {
                console.log(event)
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
          </Form.Item>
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

        </Form>
      </Modal>

    </>
  )
}
export default UpdateBookFormUC