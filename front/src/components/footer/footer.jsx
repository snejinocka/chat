import Myinput from "../myinput/myinput"
import style from "./footer.module.css"

const validateText = (text) => {
  if (text && text[0] !== " ") {
    return true
  }
  return false
}

const Footer = ({ onSend }) => {
  const sendMessage = async () => {
    const text = document.getElementById("input").value

    if (validateText(text) && onSend) {
      onSend(text)
      document.getElementById("input").value = ""
    }
  }

  return (
    <div className={style.foot}>
      <Myinput width={730} height={50} id={"input"} />
      <button className={style.button} onClick={sendMessage}>
        {" "}
      </button>
    </div>
  )
}

export default Footer
