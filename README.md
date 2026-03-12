Document360 Content Migration Task



This project demonstrates a simple migration process where content from a Microsoft Word document (.docx) is converted into HTML and prepared for upload to Document360 using an API.

The application reads the Word document, converts the content into structured HTML, and then sends the generated HTML as part of an API request.



STEPS IMPLEMENTATION

1. Read the Word document (`sample.docx`)
2. Convert the document content to HTML using the Mammoth library
3. Save the generated HTML into `output.html`
4. Prepare an API request to upload the HTML to Document360
5. Log the API response in the terminal


TECHNOLOGIES USED 

 Node.js
 Mammoth (for DOCX → HTML conversion)
 Axios (for API requests)





Install dependencies:

npm install

Convert the Word document to HTML:

node convert.js

Send the generated HTML to Document360:

node upload.js



OUTPUT FILES 

 `output.html` – HTML generated from the Word document
 `convert_output.png` – Screenshot showing successful HTML generation
 `upload_output.png` – Screenshot showing API request execution




The API request reaches the Document360 endpoint and logs the response.
Additional API validation fields may be required based on the Document360 API configuration.
