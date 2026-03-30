import style from "./entrancepage.module.css"

const EntrancePage = () => {
  const click = () => {
    const text = document.getElementById("1").value
    if (text) {
      console.log(text)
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
