import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import Alerts from "./Alerts.jsx";
import Navbar from "./Navbar.jsx";
import { MyContext } from "../context/MyContext.jsx";
import { useContext, useState } from "react";
// import { BeatLoader	 } from "react-spinners";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import SendRoundedIcon from '@mui/icons-material/SendRounded';

function ChatWindow() {
    const {prompt, setPrompt, setReply, currThreadId, newChat, setNewChat, setPrevChats, setErrorMessage, setAllThreads} = useContext(MyContext);
    const [loading, setLoading] = useState(false);  // state-variable that triggers the loading effect

    const getReply = async() => {
        if(prompt.trim() === "") {
            return;
        }

        const userMessage = prompt;
        setLoading(true);
        setPrompt("");

        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: userMessage,
                threadId: currThreadId,
            }),
            credentials: "include"
        };

        try {
            const jsonResponse = await fetch("http://localhost:8080/api/threads", options);
            const response = await jsonResponse.json();

            if (!jsonResponse.ok) {
                throw new Error(response.error || "Something went wrong");
            }
            
            setReply(response.reply);
            setPrevChats((prevChats) => [
                ...prevChats,
                {role : "user", content : userMessage},
                {role : "assistant", content : response.reply},
            ]);

            if(newChat) {
                setNewChat(false);
                setAllThreads((prev) => [{ threadId : currThreadId, title : userMessage }, ...prev]);
            }
        } catch(err) {
            console.dir(err.message);
            setPrompt(userMessage);
            setErrorMessage(err.message);
        }

        setLoading(false);
    }

    // Append new chat to previous chats
    // useEffect(() => {
    //     if(prompt && reply) {
    //         setPrevChats(prevChats => (
    //             [...prevChats, {
    //                 role: "user",
    //                 content: prompt
    //             }, {
    //                 role: "assistant",
    //                 content: reply
    //             }]
    //         ));
    //     }

    //     setPrompt("");
    // }, [reply]);

    return (
        // Main Layout
        <Box className="chatWindow">
            <Navbar></Navbar>

            <Stack className="chatLayout" spacing={0} sx={{ flex : 1, minHeight : 0, width : "100%", overflow : "hidden" }}>
                
                {/* Error Message */}
                <Box sx={{ maxWidth : "780px", mx : "auto", mt : 2, mb : 1, flexShrink : 0 }}>
                    <Alerts></Alerts>
                </Box>

                {/* Chat Component*/}
                <Chat loading={loading}></Chat>

                {/* Loading Animation */}
                {/* <Box className="loaderDiv" sx={{ display: loading ? "flex" : "none"}}>
                    <BeatLoader className="loader" color="#fff" loading={loading} ></BeatLoader>
                </Box> */}

            </Stack>
            
            <Box className="chatInput">
                <Box className="inputBox">

                    <TextField fullWidth placeholder="Ask anything" variant="outlined" value={prompt}
                        onChange={(evt) => setPrompt(evt.target.value)}
                        onKeyDown={(evt) => {
                            if (evt.key === "Enter" && !loading) {
                                evt.preventDefault();
                                getReply();
                            }
                        }}
                        slotProps={{ input: {
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={() => {
                                                if(loading) return;
                                                getReply();
                                            }}
                                            edge="end"
                                            sx={{backgroundColor : "#173e76"}}>
                                            <SendRoundedIcon />
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }
                        }}
                        sx={{
                            "& .MuiOutlinedInput-root": {
                                // backgroundColor: "rgba(255,255,255,0.05)",
                                backgroundColor : "#171717",
                                borderRadius: "30px",
                                "& fieldset": {
                                    border: "none"
                                }
                            },
                            "& .MuiOutlinedInput-input": {
                                padding: "13px 20px",
                                fontSize: "1rem",
                                color : "#fff"
                            }
                        }}>
                    </TextField>
                </Box>

                {/* <div className="info">
                    SigmaGPT can make mistakes. Check important info.
                </div> */}

            </Box>
        </Box>
    )
}

export default ChatWindow;
