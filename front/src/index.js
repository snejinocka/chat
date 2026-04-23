import ReactDOM from "react-dom/client"
import "./global.css"
import EntrancePage from "./pages/entrancepage/entrancepage"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import ChatPage from "./pages/chatpage/chatpage"
import BackGround from "./components/background/background"

const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(
  <BrowserRouter>
    <BackGround />
    <Routes>
      <Route path="/" element={<EntrancePage />} />
      <Route path="/chat" element={<ChatPage />} />
    </Routes>
  </BrowserRouter>,
)
