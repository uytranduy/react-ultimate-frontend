import axios from "./axios.customize"
const createUserAPI = (fullName, email, password, phone) => {
    const URL_BACKEND = "/api/v1/user"
    const data = {
        fullName: fullName,
        email: email,
        password: password,
        phone: phone
    }
    return axios.post(URL_BACKEND, data)
}
const registerUserAPI = (fullName, email, password, phone) => {
    const URL_BACKEND = "/api/v1/user/register"
    const data = {
        fullName: fullName,
        email: email,
        password: password,
        phone: phone
    }
    return axios.post(URL_BACKEND, data)
}
const loginAPI = (email, password) => {
    const URL_BACKEND = "/api/v1/auth/login"
    const data = {
        username: email,

        password: password,
        delay: 2000
    }
    return axios.post(URL_BACKEND, data)
}
const getAccountAPI = () => {
    const URL_BACKEND = "/api/v1/auth/account"
    return axios.get(URL_BACKEND)
}
const fetchUserAPI = (current, pageSize) => {
    const URL_BACKEND = `/api/v1/user?current=${current}&pageSize=${pageSize}`
    return axios.get(URL_BACKEND)
}
const updateUserAPI = (_id, fullName, phone) => {
    const URL_BACKEND = "/api/v1/user"
    const data = {
        _id: _id,
        fullName: fullName,
        phone: phone
    }
    return axios.put(URL_BACKEND, data)
}
const updateUserAvatarAPI = (_id, fullName, phone, avatar) => {
    const URL_BACKEND = "/api/v1/user"
    const data = {
        _id: _id,
        fullName: fullName,
        phone: phone,
        avatar: avatar
    }
    return axios.put(URL_BACKEND, data)
}
const deleteUserAPI = (_id) => {
    const URL_BACKEND = "/api/v1/user"
    const URL_DELETE = `${URL_BACKEND}/${_id}`
    console.log(URL_DELETE)
    return axios.delete(URL_DELETE)
}
const uploadFileAPI = (file, folder) => {
    const URL_UPLOADFILE = "/api/v1/file/upload"
    let config = {
        headers: {
            'upload-type': folder,
            'Content-Type': 'multipart/form-data'
        }
    }
    const formData = new FormData()
    formData.append('fileImg', file)

    return axios.post(URL_UPLOADFILE, formData, config)
}

const logoutAPI = () => {
    const URL_BACKEND = "/api/v1/auth/logout"
    return axios.post(URL_BACKEND)
}

// book

const fetchBookAPI = (current, pageSize) => {
    const URL_BACKEND = `/api/v1/book?current=${current}&pageSize=${pageSize}`
    return axios.get(URL_BACKEND)
}
const createBookAPI = (mainText, author, price, quantity, category, thumbnail) => {
    const URL_BACKEND = "/api/v1/book"
    const obj = {
        mainText: mainText,
        author: author,
        price: price,
        quantity: quantity,
        category: category,
        thumbnail: thumbnail
    }
    return axios.post(URL_BACKEND, obj)
}
const updateBookAPI = (_id, mainText, author, price, quantity, category, thumbnail) => {
    const URL_BACKEND = "/api/v1/book"
    const obj = {
        _id: _id,
        mainText: mainText,
        author: author,
        price: price,
        quantity: quantity,
        category: category,
        thumbnail: thumbnail
    }
    return axios.put(URL_BACKEND, obj)
}
const deleteBookAPI = (_id) => {
    const URL_DELETE = `/api/v1/book/${_id}`
    console.log(URL_DELETE)
    return axios.delete(URL_DELETE)
}
export {
    createUserAPI, fetchUserAPI, updateUserAPI, deleteUserAPI, uploadFileAPI, updateUserAvatarAPI, registerUserAPI
    , loginAPI, getAccountAPI, logoutAPI, fetchBookAPI, createBookAPI, updateBookAPI,deleteBookAPI
}