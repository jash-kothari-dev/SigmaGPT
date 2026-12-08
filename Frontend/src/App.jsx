import './App.css';
import Sidebar from "./Sidebar.jsx";
import ChatWindow from "./ChatWindow.jsx";
import Signup from './SignUp.jsx';
import Login from './Login.jsx';
import { MyContext } from './MyContext.jsx';
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState(null);
  const [currThreadId, setCurrThreadId] = useState(uuidv4());
  const [prevChats, setPrevChats] = useState([]); // stores all chats of current thread
  const [newChat, setNewChat] = useState(true);
  const [allThreads, setAllThreads] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [currUser, setCurrUser] = useState(null);

  const providerValues = {
    prompt, setPrompt,
    reply, setReply,
    currThreadId, setCurrThreadId,
    prevChats, setPrevChats,
    newChat, setNewChat,
    allThreads, setAllThreads,
    errorMessage, setErrorMessage,
    currUser, setCurrUser,
  };

  useEffect(() => {
    const getCurrentUser = async() => {
      try {
        let jsonResponse = await fetch("http://localhost:8080/api/curr-user", {
          credentials: "include"
        });
        let response = await jsonResponse.json();
        setCurrUser(response.user);
      } catch(err) {
        console.log(err);
        setCurrUser(null);
      }
    };

    getCurrentUser();
  }, []);

  return (
    <BrowserRouter>
      <div className='app'>
        <MyContext value={providerValues}>
          <Routes>
            <Route path="/" element={
              <>
                <Sidebar/>
                <ChatWindow />
              </>
            } />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </MyContext>
      </div>
    </BrowserRouter>
  );
}

export default App;