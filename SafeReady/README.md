# SafeReady – Disaster Preparedness Education Website

SafeReady is a full-stack educational platform designed to teach people how to prepare for natural disasters. It provides safety resources, interactive emergency kit checklists, preparedness quizzes, and an emergency contacts manager.

## Features

- **Disaster Education**: Learn about Earthquakes, Floods, Cyclones, Wildfires, etc.
- **Emergency Kit Checklist**: Interactive 72-hour survival kit builder with progress tracking.
- **Preparedness Quiz**: Test your knowledge and see your score.
- **Emergency Contacts**: Securely store and manage vital phone numbers (Requires Login).
- **Downloadable Resources**: Access guides and templates.
- **User Authentication**: Secure JWT-based login and registration.
- **Dark Mode**: Built-in theme toggle for accessibility and comfort.

## Tech Stack

- **Frontend**: HTML5, CSS3 (Vanilla), JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)

## Setup Instructions

1. **Install Dependencies**
   Navigate to the `SafeReady` directory and run:
   ```bash
   npm install
   ```

2. **Database Setup**
   Ensure you have MongoDB installed and running locally on port `27017` (or update the `MONGODB_URI` inside the `.env` file).

3. **Environment Variables**
   The `.env` file is already created with the following defaults:
   - `PORT=9000`
   - `MONGODB_URI=mongodb://127.0.0.1:27017/safeready`
   - `JWT_SECRET=supersecretjwtkey_safeready_2026`

4. **Run the Application**
   Start the Node.js server:
   ```bash
   node server.js
   ```
   Or use nodemon for development:
   ```bash
   npx nodemon server.js
   ```

5. **Access the Website**
   Open your browser and navigate to:
   http://localhost:9000

Enjoy using SafeReady!
