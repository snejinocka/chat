import style from "./field.module.css"

const Field = ({ messageList }) => {
  return <div className={style.field}>{messageList}</div>
}

export default Field
