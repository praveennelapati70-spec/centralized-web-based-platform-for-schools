# Smart Student Hub

A comprehensive web platform for Higher Education Institutions to track, verify, and showcase student achievements.

## Project Structure
- **/client**: React (Vite) Frontend
- **/server**: Node.js (Express) Backend

## Prerequisites
- Node.js (v18+)
- PostgreSQL (for Database)

## Setup Instructions

### 1. Database Setup
1. Create a PostgreSQL database named `student_hub`.
2. Run the schema script:
   ```bash
   psql -d student_hub -f server/schema.sql
   ```

### 2. Backend Setup
1. Navigate to `/server`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node server.js
   ```
   Server will run on `http://localhost:5000`.

### 3. Frontend Setup
1. Navigate to `/client`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   App will run on `http://localhost:5173`.

## Features Implemented
- **Dynamic Dashboard**: View CGPA, Credits, and Status.
- **Activity Tracker**: Upload form for Certifications, Conferences.
- **Faculty Verification**: Workflow for approving proofs.
- **Digital Portfolio**: Public profile view with Resume download.
- **Admin Analytics**: Institutional reporting and NAAC export.
- **AI Skill Gap Analyzer**: Logic to recommend skills based on career goals.
