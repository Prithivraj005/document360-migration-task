const mammoth = require("mammoth");
const fs = require("fs");

async function convertDocxToHtml() {
  try {

    const result = await mammoth.convertToHtml({ path: "sample.docx" });

    const htmlContent = result.value;

    fs.writeFileSync("output.html", htmlContent);

    console.log("HTML file generated successfully");

  } catch (error) {
    console.log("Error:", error);
  }
}

convertDocxToHtml();