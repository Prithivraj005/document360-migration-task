Document360 Content Migration Task

Overview

This project demonstrates a simple document migration workflow from a Microsoft Word document (.docx) to the Document360 knowledge base platform.

The application reads a structured Word document, converts its contents into HTML format, and uploads the generated HTML as an article using the Document360 API.

---

Features

 Parse Microsoft Word (.docx) files
 Extract document structure (headings, paragraphs, lists, tables)
 Convert the document into clean HTML
 Upload the generated HTML content to Document360 using the Article Creation API



Technologies Used

Node.js
 Mammoth (DOCX → HTML conversion)
 Axios (HTTP API requests)
 File System module (fs)



Project Structure

document360-migration-task
│
├ sample.docx
├ convert.js
├ upload.js
├ output.html
├ convert_output.png
├ upload_output.png
├ README.md
├ package.json




Setup Instructions

Install dependencies:

npm install

Convert the Word document to HTML:

node convert.js

Upload the generated HTML to Document360:

node upload.js



Environment Variables

To run the upload script, set the following environment variable:

DOCUMENT360_API_KEY

This value should contain the API token provided for accessing the Document360 API.

Example:

DOCUMENT360_API_KEY=your_api_key_here



OUTPUT
 `output.html` contains the generated HTML from the Word document.
 `convert_output.png` shows successful HTML generation.
 `upload_output.png` shows successful article creation through the API.
