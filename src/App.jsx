import React, {useContext, useEffect, useState} from 'react'
import Login from './components/Auth/Auth/Login'
import EmployeeDashboard from './components/Auth/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Auth/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/localStorage'
import { AuthContext } from './context/AuthProvider'

const App = () => {
  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [userData, setUserData] = useContext(AuthContext)

  useEffect(() => {
      const loggedInUser = localStorage.getItem('loggedInUser')
      if(loggedInUser){
        const userData = JSON.parse(loggedInUser)
        setUser(userData.role)
        setLoggedInUserData(userData.data)
      }
    },
  [])

  const HandleLogin =(email, password) =>{
    if(email == 'admin@me.com' && password == '123'){
      setUser("admin")
      localStorage.setItem('loggedInUser', JSON.stringify({role:'admin'}))
    }
    else if(userData){
      console.log(userData)
      const employee = userData.find((e) => email == e.email && e.password == password)   
      if(employee){
        setUser("employee")
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser', JSON.stringify({role:'employee', data:employee}))
      }      
    }
    else{
      alert("Invalid credentials !")
    }
  }
 
  return (
    <>
      {!user ? (<Login HandleLogin = {HandleLogin} />) : user == 'admin' ? <AdminDashboard changeUser ={setUser}/> : (user == 'employee' ? <EmployeeDashboard data={loggedInUserData} changeUser ={setUser}/> : null)}
    </>
  )
}

export default App
