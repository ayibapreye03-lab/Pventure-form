Deployment

This project is ready for hosting with frontend on Vercel and backend on Render (recommended). Below are step-by-step instructions to deploy both services and configure environment variables.

Frontend (Vercel)
1. Create a new project on Vercel and import this repository.
2. Set the project root to the `frontend` directory.
3. Vercel will detect a Vite app. Ensure the build command is `npm run build` and the output directory is `dist`.
4. Add an environment variable (optional):
   - VITE_API_URL: https://your-backend-url.onrender.com
   If you deploy the backend to Render, set VITE_API_URL to your Render service URL.
5. Deploy. The site will be available on your Vercel domain.

Backend (Render)
Option A — Quick (recommended):
1. Go to Render (render.com) and create a new Web Service.
2. Connect your GitHub account and choose the `ayibapreye03-lab/Preye` repository.
3. Set the root to the repository (service will run the commands configured in `render.yaml` if you import it), or set the Build Command to `cd backend && npm install` and Start Command to `cd backend && npm start`.
4. Add environment variables in Render's dashboard:
   - RESEND_API_KEY (optional) — enable email notifications
   - CONTACT_EMAIL = preyeomoda96@gmail.com
   - FROM_EMAIL = noreply@pvventure.com
   - WHATSAPP_NUMBER = +2349067500968
5. Deploy the service. Note the service URL (e.g. https://pvventure-backend.onrender.com).

Option B — Docker / Manual: You can add a Dockerfile and use container-based deployment. The repository already contains a small Express backend and a package script ready to start.

After deployment
- Update Vercel's VITE_API_URL to the backend URL (e.g. https://pvventure-backend.onrender.com).
- On the live site, when a user submits the form the frontend will POST to `${VITE_API_URL}/api/submit`.

Enable email notifications
- Sign up at https://resend.com and obtain an API key.
- Add RESEND_API_KEY into Render's environment variables for the backend and redeploy.
- The backend will send an HTML email to CONTACT_EMAIL with the submission details after each successful save.

Database
- Currently submissions are stored in `backend/submissions.json` for quick testing.
- For production you should migrate to Bolt Database, Postgres, or Supabase. If you want, I can integrate Bolt DB now and commit the changes.

If you want me to deploy the services for you, tell me which: Vercel (frontend) and Render (backend) and provide the necessary access (or invite my GitHub app/deployment user) and any API keys. Otherwise connect the repo to those services and follow the steps above.
