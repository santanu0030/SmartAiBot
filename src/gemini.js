import { prevUser } from "./context/UserContext";

const Api_Url=""
 export async function generateResponse() {

    let RequestOptions={
        method:"post",
        Header:{'Content-type' : 'application/json'},
        body:JSON.stringify({
             "contents": [
    {
      "parts": [
        {
          "text": prevUser.prompt
        },
        prevUser.data?[{
          "inline_data": {
            "mime_type":prevUser.mine_type,
            "data": prevUser.data
          }
        }]:[]
      
      ]
    }
  ]
        })
    }
    try{
        let response= await fetch(Api_Url,RequestOptions)
        let data = await response.json()
        let apiResponse=data.candidates[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g,"$1").
          trim()
        
        return apiResponse
    }
    catch{

    }
 }