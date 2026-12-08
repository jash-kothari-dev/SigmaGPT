import "./Sidebar.css";
import { MyContext } from "./MyContext";
import { useEffect, useContext } from "react";
import { v4 as uuidv4 } from 'uuid';

function Sidebar() {
    const {allThreads, setAllThreads, currThreadId, setNewChat, setPrompt, setReply, setCurrThreadId, setPrevChats, setErrorMessage, currUser} = useContext(MyContext);

    const getAllThreads = async() => {
        if(!currUser) {
            setAllThreads([]);
            return;
        }

        try {
            const jsonResponse = await fetch("http://localhost:8080/api/thread/", {
                method: "GET",
                credentials: "include"
            });
            const response = await jsonResponse.json();

            if (!jsonResponse.ok) {
                throw new Error(response.error || "Something went wrong");
            }

            const filteredData = response?.map((thread) => ({threadId: thread.threadId, title: thread.title}));
            setAllThreads(filteredData);
        } catch(err) {
            console.dir(err.message);
            setErrorMessage(err.message);
        }
    }

    useEffect(() => {
        getAllThreads();
    }, [currThreadId, currUser]);

    const createNewChat = () => {
        setNewChat(true);
        setPrompt("");
        setReply(null);
        setCurrThreadId(uuidv4());
        setPrevChats([]);
    }

    const changeThread = async (newThreadId) => {
        setCurrThreadId(newThreadId);

        try {
            const jsonResponse = await fetch(`http://localhost:8080/api/thread/${newThreadId}`, {
                method: "GET",
                credentials: "include"
            });
            const response = await jsonResponse.json();

            if (!jsonResponse.ok) {
                throw new Error(response.error || "Something went wrong");
            }

            console.log(response);
            setPrevChats(response);
            setNewChat(false);
            setReply(null);
        } catch(err) {
            console.dir(err.message);
            setErrorMessage(err.message);
        }
    }

    const deleteThread = async (threadId) => {
        try {
            const jsonResponse = await fetch(`http://localhost:8080/api/thread/${threadId}`, {
                method : "DELETE",
                credentials: "include"
            });
            const response = await jsonResponse.json();

            if (!jsonResponse.ok) {
                throw new Error(response.error || "Something went wrong");
            }

            setAllThreads(prev => prev.filter((thread) => thread.threadId !== threadId));

            if(threadId === currThreadId) {
                createNewChat();
            }
        } catch(err) {
            console.dir(err.message);
            setErrorMessage(err.message);
        }
    }

    return (
        <section className="sidebar">

            <img src="src/assets/ChatGPT-logo.png" alt="ChatGPT" className="logo"/>

            {/* New Chat Button */}
            <button onClick={createNewChat}>
                <span><i className="fa-regular fa-pen-to-square"></i></span>
                New Chat
            </button>

            {/* Chat History */}
            <ul className="history">
                {
                    allThreads?.map((thread, idx) => (
                        <li key={idx} 
                            onClick={(e) => changeThread(thread.threadId)} 
                            className={thread.threadId === currThreadId ? "highlighted" : " "}
                        >
                            {thread.title}
                            <i className="fa-solid fa-trash" 
                                onClick={(e) => {
                                    e.stopPropagation(); // to stop event bubbling
                                    deleteThread(thread.threadId);
                                }}
                            ></i>
                        </li>
                    ))
                }
            </ul>

            {/* Sign */}
            <div className="sign">By Jash Kothari.</div>
        </section>
    )
}

export default Sidebar;