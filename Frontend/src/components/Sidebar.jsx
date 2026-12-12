import "./Sidebar.css";
import { MyContext } from "../context/MyContext.jsx";
import ChatHistory from "./ChatHistory.jsx";
import { useContext, useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import chatGptLogo from "../assets/ChatGPT-logo.png";
import Drawer from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import MenuIcon from '@mui/icons-material/Menu';
import Button from "@mui/material/Button";
import EditNoteIcon from '@mui/icons-material/EditNote';
import Avatar from "@mui/material/Avatar";
import PersonIcon from '@mui/icons-material/Person';
import Typography from "@mui/material/Typography";

function Sidebar() {
    const {setNewChat, setPrompt, setReply, setCurrThreadId, setPrevChats, currUser} = useContext(MyContext);
    const [isOpen, setIsOpen] = useState(false);

    const createNewChat = () => {
        setNewChat(true);
        setPrompt("");
        setReply(null);
        setCurrThreadId(uuidv4());
        setPrevChats([]);
    }

    const drawerWidth = isOpen ? 270 : 60;

    return (
        // <section className={`sidebar ${isOpen ? "sidebar--open" : "sidebar--closed"}`}>
        //     <div className="sidebar-header">
        //         {isOpen && <img src="src/assets/ChatGPT-logo.png" alt="ChatGPT" className="logo"/>}
        //         <button
        //             type="button"
        //             className="sidebar-toggle"
        //             onClick={() => setIsOpen((open) => !open)}
        //             aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
        //             title={isOpen ? "Close sidebar" : "Open sidebar"}
        //         >
        //             <i className="fa-solid fa-table-columns"></i>
        //         </button>
        //     </div>

        //     {/* New Chat Button */}
        //     <button
        //         type="button"
        //         className="new-chat-button"
        //         onClick={createNewChat}
        //         aria-label="New chat"
        //         title="New chat"
        //     >
        //         <span><i className="fa-regular fa-pen-to-square"></i></span>
        //         {isOpen && "New Chat"}
        //     </button>

        //     {isOpen && <ChatHistory createNewChat={createNewChat} />}

        //     {/* Sign */}
        //     <div className="sign">
        //         {currUser ? (
        //             <span>{currUser.username[0]}</span>
        //         ) : (
        //             <span><i className="fa-solid fa-user"></i></span>
        //         )}
        //         {isOpen && (currUser && currUser.username || "Guest User")}
        //     </div>
        // </section>

        <Drawer variant="permanent" 
        sx={{
            width: drawerWidth, 
            flexShrink : 0,
            backgroundColor : "#000000",
            "& .MuiDrawer-paper" : {
                width : drawerWidth,
                height : "100vh",
                boxSizing : "border-box",
                position : "relative",
                backgroundColor : "#000000",
                color : "#fff",
                borderRight : "1px solid #333",
                overflow : "hidden",
                // display : "flex",
                // flexDirection : "column",
                transition : "width 0.3s ease"
            }
        }}>
            <Box sx={{display : "flex", flexDirection : "column", flex: 1, height : "100%", py : 1.5, px : 1}}>

                {/* Sidebar Header */}
                <Box sx={{display : "flex", alignItems : "center", justifyContent : isOpen ? "space-between" : "center", mb : 1}}>
                    {isOpen && (
                        <Box component="img" src={chatGptLogo} alt="ChatGPT" sx={{width : 25, height : 25, objectFit : "contain"}}></Box>
                    )}

                    <IconButton onClick={() => setIsOpen(prev => !prev)} sx={{color : "whitesmoke"}}>
                        {isOpen ? <MenuOpenIcon/> : <MenuIcon/>}
                    </IconButton>
                </Box>
                
                {/* New Chat Button */}
                <Button fullWidth variant="outlined" onClick={createNewChat} startIcon={<EditNoteIcon />} 
                sx={{
                    justifyContent : isOpen ? "flex-start" : "center",
                    minWidth : 0,
                    px : isOpen ? 1.5 : 0,
                    py : 1.2,
                    borderRadius : 2,
                    textTransform : "none",
                    "& .MuiButton-startIcon" : {
                        mr : isOpen ? 1 : 0,
                        ml : 0
                    }
                }}>
                    {isOpen ? "New Chat" : ""}
                </Button>
                
                {/* Chat History */}
                {isOpen && (
                    <Box sx={{mt : 2, flex : "1 1 0", minHeight : 0, overflow : "hidden", mb : 2}}>
                        <ChatHistory createNewChat={createNewChat}></ChatHistory>
                    </Box>
                )}

                {/* User Profile at bottom */}
                <Box sx={{ 
                    display : "flex", 
                    alignItems : "center",
                    gap : 1.1, 
                    flexShrink : 0,
                    mt : "auto",
                    pt : 1,
                    pl : 1,
                    borderTop: "1px solid #333",
                    backgroundColor : "#000000",
                    position : "relative",
                    zIndex : 2}}>
                    
                    <Avatar sx={{width : 32, height : 32, fontSize : "0.9rem", fontWeight : 550, backgroundColor : "#3487bc", }}>
                        {currUser ? currUser.username[0].toUpperCase() : <PersonIcon/>}
                    </Avatar>

                    {isOpen && (
                        <Typography variant="body2" noWrap >{currUser ? currUser.username : "Guest User"}</Typography>
                    )}
                </Box>

            </Box>
        </Drawer>
    )
}

export default Sidebar;
