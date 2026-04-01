import { create } from "zustand"

const useMessagesStore = create((set) => ({
  messages: [],
  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages, message] })),
}))

export default useMessagesStore
