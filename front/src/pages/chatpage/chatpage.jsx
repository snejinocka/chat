import { useEffect, useRef, useState } from "react"
import Field from "../../components/field/field"
import Footer from "../../components/footer/footer"
import Header from "../../components/header/header"
import Message from "../../components/message/message"
import style from "./chatpage.module.css"
import useNameStore from "../../store"
import useMessagesStore from "../../messangesStore"
import axios from "axios"

const ChatPage = () => {
  const [connected, setConnected] = useState(false)
  const socket = useRef()
  const addMessage = useMessagesStore((state) => state.addMessage)
  const messages = useMessagesStore((state) => state.messages)
  const loadMessages = useMessagesStore((state) => state.loadMessages)

  useEffect(() => {
    socket.current = new WebSocket("ws://localhost:5000")

    socket.current.onopen = () => {
      setConnected(true)
      console.log("подключение установлено")
      loadMessagesFromDatabase()
    }

    socket.current.onmessage = (event) => {
      const message = JSON.parse(event.data)
      addMessage(message)
    }

    socket.current.onclose = () => {
      console.log("close")
    }

    socket.current.onerror = () => {
      console.log("error")
    }

    return () => {
      if (socket.current.readyState == WebSocket.OPEN) {
        socket.current.close()
      }
    }
  }, [])

  const loadMessageOnDatabase = async (name, message_) => {
    try {
      await axios.post("http://localhost:8000/api/message", {
        username: name,
        message: message_,
        date: new Date().toLocaleString("ru-RU"),
      })
    } catch (error) {
      console.log(error)
    }
  }

  const loadMessagesFromDatabase = async () => {
    try {
      const messages = await (
        await axios.get("http://localhost:8000/api/messages")
      ).data
      console.log(messages)
      loadMessages(messages)
    } catch (error) {
      console.log(error)
    }
  }

  const sendMessage = async (text) => {
    const message = {
      message: text,
      message_date: new Date().toLocaleTimeString("ru-RU", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      username: useNameStore.getState().name,
    }
    loadMessageOnDatabase(message.username, message.message)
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
