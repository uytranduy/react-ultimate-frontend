
import Navbar from "./components/learn/layout/navbar"
import Footer from "./components/learn/layout/footer"
import { Outlet } from "react-router-dom"
import { getAccountAPI } from "./services/api.service"
import { useContext, useEffect } from "react"
import { AuthContext } from "./components/context/auth.context"
import { Spin } from 'antd';
const App = () => {
  const { setUser, isAppLoading, setIsAppLoading } = useContext(AuthContext)
  // const delay = (milSeconds) => {
  //   return new Promise ((resolve, reject) => {
  //     setTimeout(() => {
  //       resolve()
  //     }, milSeconds)
  //   })
  // }
  useEffect(() => { fetchUserInfo() }, [])
  const fetchUserInfo = async () => {
    // await delay(4000)
    const res = await getAccountAPI()
    if (res.data) {
      setUser(res.data.user) 
    }
    setIsAppLoading(false)
  }
  return (
    <>
      {isAppLoading === true ?
        <div style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)"
        }}>
          <Spin />
        </div>

        :
        <>
          <Navbar />
          <Outlet />
          <Footer />
        </>
      }


    </>

  )
}

export default App
