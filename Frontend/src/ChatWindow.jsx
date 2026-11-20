import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import ErrorBlock from "./ErrorBlock.jsx";
import { MyContext } from "./MyContext.jsx";
import { useContext, useState, useEffect } from "react";
import { BeatLoader	 } from "react-spinners";

function ChatWindow() {
    const {prompt, setPrompt, reply, setReply, currThreadId, newChat, setNewChat, setCurrThreadId, prevChats, setPrevChats} = useContext(MyContext);

    const [loading, setLoading] = useState(false);

    const getReply = async() => {
        if(prompt.trim() === "") {
            return;
        }

        setLoading(true);

        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: prompt,
                threadId: currThreadId,
            })
        };

        try {
            const jsonResponse = await fetch("http://localhost:8080/api/chat/", options);
            const response = await jsonResponse.json();

            if (!jsonResponse.ok) {
                throw new Error(response.error || "Something went wrong");
            }

            console.log(response.reply);
            
            setReply(response.reply);
        } catch(err) {
            console.dir(err.message);
            setErrorMessage(err.message);
        }

        setLoading(false);
        if(newChat === true) setNewChat(false);
    }

    // Append new chat to previous chats
    useEffect(() => {
        if(prompt && reply) {
            setPrevChats(prevChats => {
                return [...prevChats, {
                    role: "user",
                    content: prompt
                }, {
                    role: "assistant",
                    content: reply
                }];
            });
        }

        setPrompt("");
    }, [reply]);

    return (
        <div className="chatWindow">
            {/* Navbar */}
            <div className="navbar">
                <span className="threadName">SigmaGPT <i className="fa-solid fa-angle-down"></i></span>
                <div className="userIcon">
                    <span><i className="fa-solid fa-user"></i></span>
                </div>
            </div>

            <ErrorBlock></ErrorBlock>

            {/* Chat */}
            <Chat></Chat>

            {/* Loader */}
            <div className="loaderDiv" style={{display: (!loading ? "none" : "flex")}}><BeatLoader className="loader" color="#fff" loading={loading} ></BeatLoader></div>

            {/* Chat Input */}
            <div className="chatInput">
                <div className="inputBox">
                    <input type="text" placeholder="Ask anything" 
                            value={prompt} 
                            onChange={(evt) => setPrompt(evt.target.value)}
                            onKeyDown={(evt) => evt.key === 'Enter' ? getReply() : ''} ></input>
                    <div id="sendButton" onClick={getReply} >
                        <i className="fa-solid fa-circle-arrow-up"></i>
                    </div>
                </div>
                <div className="info">SigmaGPT can make mistakes. Check important info.</div>
            </div>
            
        </div>
    )
}

export default ChatWindow;