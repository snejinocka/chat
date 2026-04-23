import { useNavigate } from "react-router-dom"
import useNameStore from "../../store"
import style from "./entrancepage.module.css"

const validateText = (text) => {
  if (text.trim().length > 2 && text[0] !== " ") {
    return true
  }
  alert("имя не может начинаться с пробела и должно быть длиннее 2 символов")
  return false
}

const EntrancePage = () => {
  const setName = useNameStore((state) => state.setName)
  const navigate = useNavigate()

  const click = () => {
    const text = document.getElementById("1").value
    if (validateText(text)) {
      setName(text)
      navigate("/chat")
      sessionStorage.setItem("username", `${text}`)
    }
  }

  return (
    <div className={style.page}>
      <h1 className={style.h}>Введите своё имя</h1>
      <input className={style.input} id="1" maxLength={15} />
      <button className={style.but} onClick={click}>
        Далее
      </button>
    </div>
  )
}

export default EntrancePage
