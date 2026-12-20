# Codveda Advanced Level – Real-Time Chat Application

A real-time chat application developed using **Node.js, Express.js, and Socket.IO** as part of the Codveda Technologies Full-Stack Development Internship – Advanced Level.

The application enables multiple users to exchange messages instantly through a web-based chat interface using WebSocket communication.

## Technologies Used

### Backend
- Node.js
- Express.js
- Socket.IO
- HTTP Server

### Frontend
- HTML5
- CSS3
- JavaScript
- Socket.IO Client

### Development Tools
- Visual Studio Code
- Git and GitHub
- Nodemon
- npm

## Project Features

- Real-time messaging between multiple connected users.
- Instant message broadcasting using Socket.IO.
- Multiple browser tabs can communicate simultaneously.
- Automatic connection and disconnection handling.
- Dynamic message display.
- Automatic scrolling to the latest message.
- Responsive and simple chat interface.

## Project Structure

```text
Task-2-WebSockets/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## How It Works

The application uses Socket.IO to establish real-time communication between the server and connected clients.

1. A user opens the chat application in a browser.
2. Socket.IO establishes a connection with the Node.js server.
3. The user enters and sends a message.
4. The client emits a `chat message` event to the server.
5. The server receives the message and broadcasts it to all connected clients.
6. Every connected browser receives the message and displays it instantly.

### WebSocket Events

| Event | Description |
|---|---|
| `connection` | Triggered when a client connects |
| `chat message` | Sends and broadcasts chat messages |
| `disconnect` | Triggered when a client disconnects |

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yohannesdaniel042/codveda-advanced-websockets.git
```

### 2. Navigate to the Project Directory

```bash
cd codveda-advanced-websockets
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open the Application

Visit:

```text
http://localhost:3000
```

## Testing the Application

To test real-time communication:

1. Start the server.
2. Open `http://localhost:3000` in Google Chrome.
3. Open another browser tab using the same address.
4. Send a message from either tab.
5. Verify that the message appears instantly in both tabs.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the server using Nodemon |
| `npm start` | Starts the server using Node.js |

## Technical Implementation

### Server-Side Communication

The server uses Socket.IO to listen for client connections and broadcast messages:

```javascript
io.on("connection", (socket) => {
    socket.on("chat message", (message) => {
        io.emit("chat message", message);
    });
});
```

### Client-Side Communication

The frontend sends and receives messages through Socket.IO:

```javascript
socket.emit("chat message", message);

socket.on("chat message", (message) => {
   
