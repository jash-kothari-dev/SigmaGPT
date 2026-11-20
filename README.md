# SigmaGPT

SigmaGPT is a full-stack AI chatbot project built using React, Node.js, Express.js and MongoDB. It uses the OpenRouter API to generate AI responses and allows users to create new chat threads, revisit previous conversations and manage their chat history.

## What it does

1. Send prompts and receive AI-generated responses through the OpenRouter API.
2. Create separate chat threads and save conversations in MongoDB.
3. View previous chats, switch between threads and delete conversations.
4. Display the latest AI response with a word-by-word typing effect, Markdown formatting and syntax-highlighted code blocks.
5. Use a dark-themed chat interface with a collapsible sidebar and loading indicator.

## Tech stack

- **Frontend:** React, Vite, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **AI integration:** OpenRouter API
- **Additional libraries:** React Markdown, remark-gfm, rehype-highlight, react-spinners, UUID

## Project structure

```text
SigmaGPT/
├── Backend/
│   ├── models/
│   │   └── Thread.js
│   ├── routes/
│   │   └── chat.js
│   ├── utils/
│   │   ├── ExpressError.js
│   │   ├── openrouterai.js
│   │   └── wrapAsync.js
│   ├── server.js
│   └── package.json
│
├── Frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── Chat.jsx
│   │   ├── ChatWindow.jsx
│   │   ├── ErrorBlock.jsx
│   │   ├── MyContext.jsx
│   │   └── Sidebar.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── .gitignore
```

## Notes

- Start the backend before using the frontend. The frontend currently sends API requests to `http://localhost:8080`.
- The backend reads the MongoDB connection string and OpenRouter credentials from `Backend/.env`.
