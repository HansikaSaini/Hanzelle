import React, { createContext, useContext, useEffect, useState } from 'react'
import { authDataContext } from './authContext' //for connecting backend,server ka base URL store hai
import axios from 'axios' //backend se data fetch karne ke liye

export const userDataContext = createContext() //userdatacontext bnaya h using this createcontext where user ka data globaly accessible hoga
function UserContext({children}) { //user  context esa Component jo sabhi childrens ko user ka data provide krega
    let [userData,setUserData] = useState("") //state variable for storing user information
    let {serverUrl} = useContext(authDataContext) //taking the info of server from backend


   const getCurrentUser = async () => {
        try {
            let result = await axios.get(serverUrl + "/api/user/getcurrentuser",{withCredentials:true}) //backend se user ka data uthayega 

            setUserData(result.data) //data jo ayega usko setuserdata variable m store krega
            console.log(result.data)

        } catch (error) {
            setUserData(null)
            console.log(error)
        }
    } //ye function decide karega ki user login hai ya nahi.

    useEffect(()=>{
     getCurrentUser()
    },[]) //jab app load hogi ye backend se data layega without any dependencies[]


    let value = {
     userData,setUserData,getCurrentUser
    } // object h jo ki context ki trah sbko pass hoyega and app ke har component ke paas userData, setUserData, aur getCurrentUser ka access hoga
    
   
  return (
    <div>
      <userDataContext.Provider value={value}> 
        {children}
      </userDataContext.Provider>
    </div> ////its a provider and object ko glolbal krdia ,ab jo bi iska component hoga vo ise use kr payega
  )
}

export default UserContext

// axios = Ye basically API se baat karne ka tool hai // data bhejna h ,fetch krna h , update and delte krna h to 
//  await = kisi promise (jaise axios call) ke resolve hone ka wait karta hai. like jabtak await api se data fetch nhi krlete tab tak vo ruka rhega then uske bad result variable m store krega 
// async =async matlab ek aisa function jo background me chale aur await se ruk kar response ka wait kare.

