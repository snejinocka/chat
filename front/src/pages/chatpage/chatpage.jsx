import { useEffect, useRef, useState } from "react"
import Field from "../../components/field/field"
import Footer from "../../components/footer/footer"
import Header from "../../components/header/header"
import Message from "../../components/message/message"
import style from "./chatpage.module.css"

const ChatPage = () => {
  const [messages, setMessages] = useState([])
  const [connected, setConnected] = useState(false)
  const socket = useRef()

  useEffect(() => {
    socket.current = new WebSocket("ws://localhost:5000")

    socket.current.onopen = () => {
      setConnected(true)
      console.log("подключение установлено")
    }

    socket.current.onmessage = (event) => {
      const message = JSON.parse(event.data)
      setMessages((prev) => [...prev, message])
    }

    socket.current.onclose = () => {
      console.log("close")
    }

    socket.current.onerror = () => {
      console.log("error")
    }
  }, [])

  const sendMessage = async (text) => {
    const message = {
      messageText: text,
      time: new Date().getHours() + ":" + new Date().getMinutes(),
    }

    socket.current.send(JSON.stringify(message))
  }

  return (
    <div className={style.chatpage}>
      <Header name={"Чат"} />
      <Field
        messageList={messages.map((mess) => (
          <Message message={mess}></Message>
        ))}
      />
      <Footer onSend={sendMessage} />
    </div>
  )
}

export default ChatPage
