import { create } from "zustand"

const getCookie = (name) => {
  for (const cookieStr of document.cookie.split(";")) {
    const [strName, strValue] = cookieStr.split("=")
    if (decodeURIComponent(strName) === name) {
      return strValue
    }
  }
}

const useNameStore = create((set) => ({
  name: sessionStorage.getItem("username"),
  setName: (newname) => set({ name: newname }),
}))

export default useNameStore
