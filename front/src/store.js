import { create } from "zustand"

const useNameStore = create((set) => ({
  name: "",
  setName: (newname) => set({ name: newname }),
}))

export default useNameStore
