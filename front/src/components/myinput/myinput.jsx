import style from "./myinput.module.css"

const Myinput = ({ width, height, id }) => {
  return (
    <textarea
      maxLength={500}
      id={id}
      className={style.input}
      style={{ width: `${width}px`, height: `${height}px` }}
    ></textarea>
  )
}

export default Myinput
