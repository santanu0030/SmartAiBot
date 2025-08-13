import React, { useContext } from 'react'
import "../App.css"
import { RiImageAiLine } from "react-icons/ri";
import { RiImageAddLine } from "react-icons/ri";
import { MdChatBubbleOutline } from "react-icons/md";
import { FiPlus } from "react-icons/fi";
import { FaArrowUpLong } from "react-icons/fa6";
import { dataContext, prevUser, user } from '../context/UserContext';
import Chat from './Chat';
import { generateResponse } from '../gemini';
import { query } from '../huggingFace';
export const Home = () => {
    let{startRes,setStartRes,popUp,setPopUp,input,setInput,feature,setFeature,showResult,setShowResult,prevFeature,setPrevFeature,genImageUrl,setGenImgUrl}=useContext(dataContext)
    async function handelSubmit(e){

        setStartRes(true)
        setPrevFeature(feature)
      
        setShowResult("")
        prevUser.data=user.data;
        prevUser.mine_type=user.mine_type;
        prevUser.imgUrl=user.imgUrl;
        prevUser.prompt=input
        setInput("")
      let result= await generateResponse()
      setShowResult(result)
      setFeature=("chat")
      user.data=null
      user.mine_type=null
      user.imgUrl=null
    }
    function handleImage(e){
        setFeature("upimg")
        let file = e.target.files[0]

        let reader = new FileReader()
        reader.onload=(event)=>{
          let base64=event.target.result.split(",")[1]
          user.data=base64
          user.mine_type=file.type
          console.log(event);
          user.imgUrl=`data:${user.mine_type};base64,${user.data}`
        }
        
        reader.readAsDataURL(file)
    }
   async function handelGenerateImg(){
        setStartRes(true)
        setPrevFeature(feature)
        setGenImgUrl("")
          prevUser.prompt=input
       let result= await query ().then((e)=>{
        console.log(e);
        let url= URL.createObjectURL(e)
        setGenImgUrl(url)
        
        
       })
       setInput("")
        setFeature("chat")
    }
  return (
    <div className='home'>
        <nav>
            <div className='logo'onClick={()=>{
                setFeature("chat")
                setStartRes(false)
            }}>
             Smart AI Bot

            </div>
        </nav>


            {!startRes? <div className="hero">
        <span id='tag'>What I Help with ?</span>
        <div className="cate">
                <div className="upImg" onClick={()=>{
                    document.getElementById("inputImg").click()
                }}>
                    <RiImageAddLine />
                    <span>Upload Image</span>
                </div>
                <div className="genImg" onClick={()=>setFeature("genimg")}>
                    <RiImageAiLine />
                    <span>Generate Image</span>
                </div>
                <div className="chat" onClick={()=>setFeature("chat")}>
                    <MdChatBubbleOutline />
                    <span>Let's Chat</span>
                </div>
            </div>

    </div>
    :
    <Chat/>
    }
    <input type='file' accept='image/*' hidden id='inputImg' onChange={handleImage}/>
    <form  className="input-box"onSubmit={(e)=>{
          e.preventDefault()
        if(input){
            if(feature=="genimg"){
                handelGenerateImg()
            }
            else{
             handelSubmit(e)
            }
         }
        }
       }>
        {popUp? <div className="popup">
            <div className="select-up" onClick={()=>{
                setPopUp(false)
                setFeature("chat")
                    document.getElementById("inputImg").click()
                }}>
                <RiImageAddLine />
                <span>Upload Image</span>
            </div>
            <div className="select-gen" onClick={()=>{
                setPopUp(false)
                setFeature("genimg")}}>
                <RiImageAiLine />
                   <span>Generate Image</span>
            </div>
        </div> : null}
        
        <div id='add'onClick={()=>{
            setPopUp(prev=>!prev)
        }}>
            {feature=='genimg'? <RiImageAiLine style={{ color: "rgb(20, 216, 230)" }}/>:<FiPlus />}
            
        </div>
        <input type="text" placeholder='Ask Something...' onChange={(e)=>setInput(e.target.value)} value={input}/> //
        {input ? <button id='submit'>
            <FaArrowUpLong />
        </button>: null}
        
    </form>
    </div>
  )
}
export default Home