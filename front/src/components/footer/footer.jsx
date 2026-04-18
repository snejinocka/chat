import { useRef } from "react"
import Myinput from "../myinput/myinput"
import style from "./footer.module.css"

const Footer = ({ onSend }) => {
  const sendMessage = async () => {
    const text = document.getElementById("input").value

    if (text && onSend) {
      onSend(text)
      console.log("vizov")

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
