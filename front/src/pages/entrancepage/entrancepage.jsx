import { useNavigate } from "react-router-dom"
import useNameStore from "../../store"
import style from "./entrancepage.module.css"

const EntrancePage = () => {
  const setName = useNameStore((state) => state.setName)
  const navigate = useNavigate()

  const setCookie = (name, value) => {
    document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`
  }

  const click = () => {
    const text = document.getElementById("1").value
    if (text) {
      setName(text)
      navigate("/chat")
      sessionStorage.setItem("username", `${text}`)
    }
  }

  return (
    <div className={style.page}>
      <h1 className={style.h}>Введите своё имя</h1>
      <input className={style.input} id="1" />
      <button className={style.but} onClick={click}>
        Далее
      </button>
    </div>
  )
}

export default EntrancePage
