📦 How to Install and Run
1. Clone the repository
bash
Copy
Edit
git clone https://github.com/your-username/apify-webapp.git
cd apify-webapp
2. Install backend
bash
Copy
Edit
cd backend
npm install
npm start
The backend runs on http://localhost:5000

3. Install frontend
bash
Copy
Edit
cd ../frontend
npm install
npm start
The frontend runs on http://localhost:3000

🎭 Actor Used for Testing
We tested with the official Apify actor:

apify~web-scraper

Input example used:

json
Copy
Edit
{
  "startUrls": [{ "url": "https://example.com" }],
  "linkSelector": "a",
  "pageFunction": "async function pageFunction(context) {\n  return {\n    title: context.document.title,\n    url: context.request.url\n  };\n}"
}
🧠 Assumptions & Design Choices
✅ Schema fetching is optional — users can input any valid JSON manually.

✅ Actor run polling logic is simplified — we wait for run completion and then fetch output dataset.

✅ Backend is kept minimal — only key API routes: /actors, /run.

✅ Frontend uses Bootstrap and React functional components for clarity.

❗️Assumes user will enter a valid Apify API key and JSON structure matching their actor's input schema.

📸 Demo Flow
1. User enters API key and clicks Fetch My Actors

2. Select an actor from the dropdown

3. Provide manual JSON input

4. Click Run Actor and see results