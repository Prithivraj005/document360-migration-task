const axios = require("axios");
const fs = require("fs");

// API details from the email
const API_KEY = "TvrDSpEEHxJVgfim9Gbqpw9ZZ5Vz2XwCFnPFqQ2DMFBl/A+ZI4PAfRO9qOGyG14nflFJ5n/8HuMsM2wiNzlBmT0QTuT1ktlNh0ueEqCKaRaSwygmVAbl3u5oKyyt3IYcKTLXz8XbxfYcXyG36rCFvA==";
const USER_ID = "9bc90a13-4c7a-45e6-b51d-839bc3a5a209";

// Correct values retrieved from Swagger
const PROJECT_VERSION_ID = "8de99e99-94af-4315-9047-8fd5f90b2f8d";
const CATEGORY_ID = "d7d6247f-f59d-4450-93f2-e728d5d31127";

async function uploadArticle() {

    try {

        // Read generated HTML
        const htmlContent = fs.readFileSync("output.html", "utf8");

        // API payload
        const payload = {
            title: "Migration Test Article - Prithiv Raj",
            content: htmlContent,
            category_id: CATEGORY_ID,
            project_version_id: PROJECT_VERSION_ID,
            order: 0,
            user_id: USER_ID,
            content_type: null,
            slug: null
        };

        const response = await axios.post(
            "https://apihub.document360.io/v2/Articles",
            payload,
            {
                headers: {
                    accept: "application/json",
                    api_token: API_KEY,
                    "Content-Type": "application/json"
                }
            }
        );

        console.log("Article created successfully!");
        console.log(response.data);

    } catch (error) {

        console.log("Upload failed:");
        console.log(error.response?.data || error.message);

    }

}

uploadArticle();