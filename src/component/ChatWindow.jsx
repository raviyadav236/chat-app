import React from "react"
import MessageInput from "./MessageInput"
import ChatHeader from "./ChatHeader"

export default function ChatWindow({ user }) {
  return (
    <div className=" flex flex-col h-screen w-full">

      {/* Header */}  
      <ChatHeader user={user} />

      {/* Messages */}
      <div className="flex-1 bg-slate-100 p-4">
        messages here
      </div>

      {/* Input */}
      <div className="p-2 border-t m-0 bg-white">
<MessageInput onsend={(msg) => console.log(msg)} />
      </div>
    </div>
  )
}