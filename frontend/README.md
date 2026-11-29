# Learnify – Coaching Class Admission System (Frontend Starter)

**Tagline:** Learn. Grow. Succeed.  
**Full title:** Learnify – Coaching Class Admission System  
**Developer:** Omkar Gilbile

This is the animated React frontend starter for the Learnify project. It follows the project requirements supplied in the project handbook: Admin, Student and Faculty roles; course browsing; admission workflow; batches; attendance; fee records; dashboard statistics; search; and responsive pages.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open the terminal in this folder and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Demo walkthrough

- Landing page: browse courses and use **Log in** or **Apply for admission**.
- Login page: choose Admin, Student or Faculty and press **Sign in**.
- Dashboard: navigate using the left menu. In the demo, Add Student and Approve actions update in-memory React state.
- The sample names and dashboard figures are demonstration data only.

## Important implementation status

This deliverable is the **frontend demo**, not the complete full-stack application yet. Login is a role-selection demo; it does not authenticate users. Data is held in React state and is not saved to MySQL. The next development stage is the Spring Boot REST API, MySQL entities/repositories, JWT authentication, role-based authorization, validation, and frontend API integration as required by the handbook.

## Project branding

- Logo: Learnify
- Browser title: Learnify | Coaching Classes
- Dashboard: Learnify Admin Dashboard (dashboard workspace)
- Login heading: Welcome to Learnify
- Hero line: Your Future Starts Here
- Tagline: Learn. Grow. Succeed.
