import axios from "axios";

const API_KEY = import.meta.env.VITE_API_KEY;

export const sendMessageToAI  = async(msg)=>{
    try{

        const res = await axios.post(       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,{
            contents:[{parts:[{text:msg}]}],
        }
    );

    const reply =  res?.data?.candidates?.[0]?.content?.parts[0]?.text;

    return reply || "no response from ai"
}
catch(error){
console.log("full error" , error);
console.log("RESPONSE:", error?.response);
console.log(" DATA", error.response?.data );

return "Error: Ai is not responding"
}
}