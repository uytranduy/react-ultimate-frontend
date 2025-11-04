import { Button, Col, Form, Input, InputNumber, Modal, notification, Row, Select } from "antd"
import { useEffect, useState } from "react";
import { createBookAPI, uploadFileAPI } from "../../services/api.service";

const AddBookFormUC = (props) => {
  const { loadBook } = props
  const [isModalOpen, setIsModalOpen] = useState()
  const [form] = Form.useForm()
  const { Option } = Select;
  //upload file
  const [selectedFile, setSelectedFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [thumbnail, setThumbnail] = useState();
  const [loadingCreateForm, setLoadingCreateForm] = useState(false)
  const showModal = () => {
    setIsModalOpen(true);
  };
  const handlOk = () => {
    setLoadingCreateForm(true)
    form.submit()

  }
  const handleCancel = () => {
    setIsModalOpen(false);
    form.resetFields();
    setPreview(null)
  };
  const onFinish = (values) => {
    console.log(values)
    if (thumbnail && values) {
      handleCreateBook(values)
    }
  }

  const selectAfter = (
    <Select defaultValue="VND" style={{ width: 60 }}>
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
    setThumbnail(null);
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
  const handleCreateBook = async (values) => {
    const res = await createBookAPI(values.mainText, values.author, values.price, +values.quantity, values.category, thumbnail);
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
    setLoadingCreateForm(false)
  }
  return (
    <>
      <div style={{ margin: "20px 10px", display: "flex", justifyContent: "space-between" }}>
        <h4>Book Table</h4>
        <Button type="primary" onClick={showModal}>Create Book</Button>
      </div>


      <Modal
        title="Basic Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}

        onOk={handlOk}
        okButtonProps={{
          loading: loadingCreateForm
        }}
        onCancel={handleCancel}
      >
        <Form
          form={form}
          name="control-hooks"
          onFinish={onFinish}
          style={{ maxWidth: 600 }}
          layout="vertical"
        >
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
export default AddBookFormUC