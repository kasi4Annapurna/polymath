POLYMATH

RUN ON YOUR COMPUTER
1. Install Node.js (version 18 or newer) from nodejs.org.
2. Unzip. Open key.txt, replace the text with your full wsl_live_ key, save.
3. Windows: double-click start.bat.  Mac/Linux: run  node server.js
4. Open http://localhost:3000  (only your computer can see this).

PUT IT ONLINE FOR EVERYONE (Vercel, free account)
1. Put this folder in a GitHub repository (key.txt is ignored by git.
   If you upload files by hand on github.com, DO NOT upload key.txt).
2. vercel.com > Add New Project > import the repository.
3. Settings > Environment Variables: WIRESEAL_API_KEY = your key. Redeploy.
4. Share the vercel.app link.

LIMITS (honest)
- Quiz: 1,200 DSA and 531 AI practice questions (no API). Number questions
  are generated from templates, so many are variations of the same idea.
- Games, problem list, pattern hints and the free code check: no API needed.
- Line by line answers: AI first; if it does not reply, the built-in tested
  answer is used (all 134 listed problems). Other problems need AI.
- Each browser gets 3 AI asks a day (AI_PER_DAY in public/index.html).
- AI: your providers allow about 200 requests a DAY in total, for all users.
  The app stops at 180 a day and 10 an hour per person, and reuses answers.
  On Vercel these counters are approximate (they reset when it restarts).
  Connect more providers on the Wireseal key page to get more.
- No accounts. Progress is saved in each person's browser.
- Problem statements are not copied; each one links to LeetCode.
