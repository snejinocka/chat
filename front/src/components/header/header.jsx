import React from "react"
import style from "./header.module.css"

const Header = ({ name }) => {
  return (
    <div className={style.head}>
      <h2 className={style.name}>{name}</h2>
    </div>
  )
}

export default Header
