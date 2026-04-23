import style from "./message.module.css"

const Message = ({ message }) => {
  return (
    <div className={style.mess}>
      <h2 className={style.autor}>{message.username}</h2>
      <p className={style.text}>{message.message}</p>
      <h3 className={style.time}>{message.message_date}</h3>
    </div>
  )
}

export default Message
