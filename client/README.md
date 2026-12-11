Readify
Readify is a web-based text-to-speech reader. The current version lets
users upload a PDF, TXT, or DOCX document, extract its text, edit the
text, choose an available English browser voice, and listen to it.
Current progress
The basic frontend is working:
- Document upload and text extraction
- Text editing and clearing
- English voice selection
- Speech speed control
- Browser-based text-to-speech playback
- Reusable React components
Note: At this stage, speech is played through the browser's Web Speech
API. A backend-powered TTS service, audio-file generation/download,
user accounts, and document history are future development tasks
unless separately implemented.

Technologies used
  Technology / package                Purpose
  React                               Builds the user interface with
reusable components

  Vite                                Frontend development server and
build tool

  Tailwind CSS                        Styling and responsive layout

  JavaScript                          Application logic

  Axios                               HTTP requests to the backend when
needed

  React Router DOM                    Frontend routing when needed

  Lucide React                        Icons

  PDF.js (pdfjs-dist)               Extracts text from PDF files

  Mammoth (mammoth)                 Extracts text from DOCX files

  Web Speech API (speechSynthesis)  Reads text aloud using voices
available in the browser

  Node.js                             JavaScript runtime for the backend

  Express                             Backend API framework

  MongoDB / Mongoose                  Planned database and object
modelling

  Multer                              Planned backend file-upload
handling

  dotenv                              Loads environment variables

  CORS                                Allows requests between frontend
and backend

  pdf-parse                           Planned server-side PDF text
extraction
Nodemon                             Restarts the backend during
development
Packages installed
Frontend
The main frontend packages used or set up for this project:
npm install axios react-router-dom lucide-react
npm install pdfjs-dist mammoth
npm install tailwindcss @tailwindcss/vite
Backend
The backend packages set up for the project:
npm install express cors dotenv mongoose multer pdf-parse@1.1.1
npm install -D nodemon
The browser's Web Speech API is built into supported browsers, so it
does not need an npm installation.
Project structure
Readify/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── FileUploader.jsx
│   │   │   ├── TextEditor.jsx
│   │   │   ├── VoiceSelector.jsx
│   │   │   └── AudioPlayer.jsx
│   │   ├── pages/
│   │   │   └── Reader.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
│
├── server/
│   ├── src/
│   │   └── server.js
│   └── package.json
│
└── README.md
How the current application works
1. The user selects or drops a PDF, TXT, or DOCX file.
2. FileUploader.jsx reads the file in the browser.
3. PDF.js extracts text from PDF files; Mammoth extracts text from DOCX
   files. TXT content is read directly.
4. The extracted text is passed to Reader.jsx and displayed in
   TextEditor.jsx.
5. The user can edit or clear the text.
6. VoiceSelector.jsx lists available English browser voices and
   controls speech speed.
7. AudioPlayer.jsx uses window.speechSynthesis to speak the text.
Run the project
Open two terminals.

Terminal 1 --- Frontend
cd client
npm run dev
Terminal 2 --- Backend
cd server
npm run dev
The frontend is typically available at the local URL printed by Vite
(often http://localhost:5173). The backend uses the port configured in
the server environment/code (currently set to port 5000).
Viva preparation: common questions
1. What is Readify?
Readify is a web application that converts document text or user-entered
text into speech so users can listen instead of reading everything on
screen.

2. What is MERN?
MERN stands for MongoDB, Express.js, React, and Node.js.

3. Why did you use React?
React helps us build a component-based user interface. We can reuse
components such as the header, sidebar, uploader, editor, voice
selector, and audio player.

4. What is Vite?
Vite is a frontend build tool and development server. It provides fast
startup and hot module replacement during development.

5. What is PDF.js?
PDF.js is a JavaScript library used to display and read PDF documents
and extract their text in our application.

6. What is Mammoth?
Mammoth is a JavaScript library that extracts text and basic document
content from DOCX files.

7. What is the Web Speech API?
It is a browser API. Its speechSynthesis feature converts text into
spoken audio using voices available on the user's device or browser.

8. Did we install a separate text-to-speech package?
No. The current version uses the browser's built-in Web Speech API, so
no separate TTS npm package is required.

9. What is Tailwind CSS?
Tailwind CSS is a utility-first CSS framework used to style the
interface with ready-made utility classes.

10. What is the purpose of Express and MongoDB?
Express is used to create backend APIs. MongoDB is intended to store
application data, such as user and document records, when those features
are implemented.

11. Does the current version generate an MP3 file?
Not yet. The current version speaks text through the browser. Generating
and downloading audio files requires a separate TTS/audio-generation
implementation.

12. What are the current limitations?
Available voices depend on the browser and operating system. The current
implementation may also need text chunking for very long documents.
Scanned PDFs need OCR because they contain images rather than selectable
text.
Future improvements
- Add backend authentication and user accounts.
- Save documents and reading history in MongoDB.
- Add a dedicated open-source TTS engine for audio-file generation.
- Support MP3 download.
- Improve playback for long documents with chunking and progress
  controls.
- Add OCR support for scanned PDFs.
- Add more languages and voices.
Project: Readify
Current stage: Basic frontend and browser-based text-to-speech