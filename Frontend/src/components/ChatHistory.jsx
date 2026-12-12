import List from "@mui/material/List";
import "./ChatHistory.css";
import { MyContext } from "../context/MyContext";
import { useEffect, useContext } from "react";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from '@mui/icons-material/Delete';

function ChatHistory({ createNewChat }) {
    const {allThreads, setAllThreads, currThreadId, setNewChat, setReply, setCurrThreadId, setPrevChats, setErrorMessage, currUser} = useContext(MyContext);

    const getAllThreads = async() => {
        if(!currUser) {
            setAllThreads([]);
            return;
        }

        try {
            const jsonResponse = await fetch("http://localhost:8080/api/threads", {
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

    const changeThread = async (newThreadId) => {
        setCurrThreadId(newThreadId);

        try {
            const jsonResponse = await fetch(`http://localhost:8080/api/threads/${newThreadId}`, {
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
            const jsonResponse = await fetch(`http://localhost:8080/api/threads/${threadId}`, {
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
        // <ul className="history">
        //     {
        //         allThreads?.map((thread, idx) => (
        //             <li key={idx}
        //                 onClick={() => changeThread(thread.threadId)}
        //                 className={thread.threadId === currThreadId ? "highlighted" : " "}
        //             >
        //                 {thread.title}
        //                 <i className="fa-solid fa-trash"
        //                     onClick={(e) => {
        //                         e.stopPropagation(); // to stop event bubbling
        //                         deleteThread(thread.threadId);
        //                     }}
        //                 ></i>
        //             </li>
        //         ))
        //     }
        // </ul>

        <List sx={{
            width : "100%",
            height : "100%",
            minHeight : 0,
            overflowX : "hidden",
            overflowY : "auto",
            p : 0,
            "&::-webkit-scrollbar": {
                width: "5px"
            },
            "&::-webkit-scrollbar-thumb": {
                backgroundColor: "#171717",
                borderRadius: "5px"
            },
            "&::-webkit-scrollbar-track": {
                backgroundColor: "transparent"
            }
        }}>
            { allThreads?.map((thread) => (
                    <ListItem key={thread.threadId} disablePadding 
                        sx={{
                            mb : 0.5,
                            // Show delete icon on hover
                            "&:hover .delete-chat": {
                                opacity : 1,
                                visibility : "visible"
                            },
                            // Make room for delete icon on hover
                            "&:hover .MuiListItemButton-root" : {
                                pr : 5
                            }

                        }}
                    >
                        <ListItemButton selected={thread.threadId === currThreadId} onClick={() => changeThread(thread.threadId)}
                            sx={{
                                borderRadius : 1.5,
                                py : 0.5,
                                px : 1,
                                color : "#ffffff",
                                "&:hover" : {
                                    backgroundColor : "#1a1a1a"
                                },
                                "&.Mui-selected" : {
                                    backgroundColor : "#222222",
                                    color : "#fff"
                                },
                                "&.Mui-selected:hover" : {
                                    backgroundColor : "#1a1a1a"
                                }
                            }}>
                            <ListItemText primary={thread.title} slotProps={{primary : {sx : {fontSize : "0.9rem"}, noWrap : true}}}></ListItemText>
                        </ListItemButton>

                        <IconButton className="delete-chat" size="small"
                            onClick={(e) => {
                                e.stopPropagation();
                                deleteThread(thread.threadId);
                            }}
                            sx={{
                                position: "absolute",
                                right: 8,
                                top: "50%",
                                transform: "translateY(-50%)",
                                color: "#fff",
                                opacity: 0,
                                visibility: "hidden",
                                transition: "opacity 0.2s ease",
                                "&:hover": {
                                    color: "#f87171",
                                    // backgroundColor: "rgba(248,113,113,0.1)"
                                    backgroundColor : "#1a1a1a"
                                }
                            }}>
                            <DeleteIcon fontSize="small" />
                        </IconButton>
                    </ListItem>
                ))
            }
        </List>
    )
}

export default ChatHistory;
