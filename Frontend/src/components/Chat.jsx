import "./Chat.css";
import { useContext, useState, useEffect } from "react";
import { MyContext } from "../context/MyContext";
import Markdown from 'react-markdown';
import remarkGfm from "remark-gfm";
import rehypeHighlight from 'rehype-highlight';
import "highlight.js/styles/github-dark.css";
import Box from "@mui/material/Box";
// import Stack from "@mui/material/Stack";
// import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import { BeatLoader	 } from "react-spinners";

function Chat({loading}) {
    const {newChat, prevChats, reply} = useContext(MyContext);
    const [latestReply, setLatestReply] = useState(null);

    useEffect(() => {
        if (reply === null) {
            setLatestReply(null);
            return;
        } 

        if (!prevChats?.length) return;

        const content = reply.split(" ");   // individual words

        let idx = 0;
        const interval = setInterval(() => {
            setLatestReply(content.slice(0, idx+1).join(" "));
            idx++;

            if(idx >= content.length) {
                clearInterval(interval);
            }
        }, 40);

        return () => clearInterval(interval);
    }, [prevChats, reply]);

    return (
        // <>
        //     {newChat && <h1>Start a New Chat!</h1>}
        //     <div className="chats">
        //         {
        //             prevChats?.slice(0, -1).map((chat, idx) =>
        //                 <div className={chat.role === "user" ? "userDiv" : "gptDiv"} key={idx} >
        //                     {
        //                         chat.role === "user"?
        //                         <p className="userMessage">{chat.content}</p> :
        //                         <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]} >{chat.content}</Markdown>
        //                     }
        //                 </div>
        //             )
        //         }

        //         {
        //             prevChats.length > 0 && (
        //                 <>
        //                     {
        //                         latestReply === null ? (
        //                             <div className="gptDiv" key={"non-typing"} >
        //                                 <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]} >{prevChats[prevChats.length - 1].content}</Markdown>
        //                             </div>
        //                         ) : (
        //                             <div className="gptDiv" key={"typing"} >
        //                                 <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]} >{latestReply}</Markdown>
        //                             </div>
        //                         )
        //                     }
        //                 </>
        //             )
        //         }
                
        //     </div>
        // </>

        <>
            {/* {newChat && (
                <Box component="h1">
                    Start a New Chat!
                </Box>
            )} */}

            {/* Main Chat Container */}
            <Box className="chats">
                <Box className={newChat && prevChats.length === 0 ? "chatContent chatContent--new" : "chatContent"}>

                    {newChat && prevChats.length === 0 && (
                    <Box component="h1" className="newChatHeading" >
                        Start a New Chat!
                    </Box>
                )}

                    {
                        prevChats?.slice(0, -1).map((chat, idx) => (

                            <Box className={chat.role === "user" ? "userDiv" : "gptDiv"} key={idx}>
                                {
                                    chat.role === "user" ?

                                    <Paper component="p" elevation={0} className="userMessage"
                                        sx={{
                                            backgroundColor: "#173e76",
                                            color : "#fff",
                                            fontSize : "0.9rem",
                                            borderRadius: "15px",
                                            boxShadow: "none"
                                        }}>
                                        {chat.content}
                                    </Paper>
                                    :
                                    <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]} >
                                        {chat.content}
                                    </Markdown>
                                }
                            </Box>

                        ))
                    }


                    {/* Latest AI Response */}
                    {
                        prevChats.length > 0 && ( latestReply === null ?

                            <Box className="gptDiv" key="non-typing">
                                <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]} >
                                    {prevChats[prevChats.length - 1].content}
                                </Markdown>
                            </Box>
                            :
                            <Box className="gptDiv" key="typing">
                                <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]} >
                                    {latestReply}
                                </Markdown>
                            </Box>

                        )
                    }

                    {/* Loader */}
                    {loading && (
                        <Box sx={{position : "sticky", bottom : 4, height : "30px", width : "50px", borderRadius : "25px", backgroundColor : "#000000", border : "1px solid #333", display : "flex", justifyContent : "center", alignItems : "center", margin: "0 auto"}}>
                            <BeatLoader className="loader" color="#fff" loading={loading} />
                        </Box>
                    )}

                </Box>
            </Box>
        </>
    );
}

export default Chat;