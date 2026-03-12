const axios = require("axios");
const fs = require("fs");

const API_KEY = "TvrDSpEEHxJVgfim9Gbqpw9ZZ5Vz2XwCFnPFqQ2DMFBl/A+ZI4PAfRO9qOGyG14nflFJ5n/8HuMsM2wiNzlBmT0QTuT1ktlNh0ueEqCKaRaSwygmVAbl3u5oKyyt3IYcKTLXz8XbxfYcXyG36rCFvA==";
const USER_ID = "9bc90a13-4c7a-45e6-b51d-839bc3a5a209";

async function uploadArticle() {

  const htmlContent = fs.readFileSync("output.html", "utf8");

  const payload = {
    title: "Migration Test Article - Prithiv Raj",
    content: htmlContent,
    userId: USER_ID,
    projectVersionId: 1
  };

  console.log("API Payload Prepared:");
  console.log(payload);

  try {

    const response = await axios.post(
      "https://apihub.document360.io/v2/articles",
      payload,
      {
        headers: {
          api_token: API_KEY,
          "Content-Type": "application/json"
        }
      }
    );

    console.log("Article created successfully");
    console.log(response.data);

  } catch (error) {

    console.log("API request sent but failed validation.");
    console.log(error.response?.data);

  }

}

uploadArticle();