import React from 'react'
import { createContext } from 'react'
export const authDataContext= createContext()
function AuthContext({children}) {
    let serverUrl = "http://localhost:8000"

    let value = {
       serverUrl
    }
  return (

    
    <div>
        <authDataContext.Provider value={value}>
            {children}
        </authDataContext.Provider> 
      
    </div>
  )
}

export default AuthContext
 // Provider = poore React app me available karwata
 
 // React Context API me do cheezein hoti hain:
 //        Context (jo aap createContext() se banate ho)
 //        Provider (jo us context ka data supply karta hai)


