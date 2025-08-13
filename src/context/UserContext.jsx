import React, { createContext, useState } from 'react'
import { use } from 'react'
export const dataContext = createContext()
 export let user={
    data:null,
    mine_type:null,
    imgUrl:null
}
export let prevUser={
    data:null,
    mine_type:null,
    prompt:null,
    imgUrl:null
}
function UserContext({children}) {
    let[startRes,setStartRes]=useState(false)
    let[popUp,setPopUp]=useState(false)
    let[input,setInput]=useState("")
    let[feature,setFeature]=useState("chat")
    let[showResult,setShowResult]=useState("")
    let [prevFeature,setPrevFeature]= useState("chat")
    let [genImageUrl,setGenImgUrl]= useState()
    let value={
        startRes,setStartRes,
        popUp,setPopUp,input,setInput,feature,setFeature,showResult,setShowResult,prevFeature,setPrevFeature,genImageUrl,setGenImgUrl
    }
  return (
    <div>
        <dataContext.Provider value={value}>
        {children}
        </dataContext.Provider>
    </div>
  )
}

export default UserContext