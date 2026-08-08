# Chrome Text Saver

A lightweight Chrome and Microsoft Edge extension that saves selected web content to local text files.

## Features

- Save selected text from Chrome and Microsoft Edge
- Single alphabetic words are saved to `words.txt`
- Sentences and other selected content are saved to `notes.txt`
- Local Python Flask backend
- No cloud database
- Local file storage

## Tech Stack

- JavaScript
- Chrome Extension Manifest V3
- Microsoft Edge Extensions
- Python
- Flask
- REST API
- TXT file storage

## Project Structure

```text
ChromeTextSaver/
├── extension/
│   ├── manifest.json
│   ├── background.js
│   └── content.js
│
├── python/
│   └── server.py
│
├── .gitignore
├── README.md
└── requirements.txt