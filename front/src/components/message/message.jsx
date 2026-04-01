import style from "./message.module.css"

const Message = ({ message }) => {
  return (
    <div className={style.mess}>
      <h2 className={style.autor}>{message.autor}</h2>
      <p className={style.text}>{message.messageText}</p>
      <h3 className={style.time}>{message.time}</h3>
    </div>
  )
}

export default Message
