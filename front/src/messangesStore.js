import { create } from "zustand"

const useMessagesStore = create((set) => ({
  messages: [],
  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages, message] })),
  loadMessages: (messagesArr) => set({ messages: messagesArr }),
}))

export default useMessagesStore
