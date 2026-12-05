# Logins Setup (Supabase)

Only Registration is public. Everyone else signs up, starts as Pending, and a board member approves them in **Board Admin**.

## One-Time Setup

1. **Create the project.** At supabase.com, make a new project (for example `monsters-2027`, region West US). Keep it separate from the sign-ups site.
2. **Run the schema.** Go to SQL Editor, then New query. Paste all of `supabase/schema.sql` and press Run. It's safe to run again later.
3. **Add the first board admins.** In a new query, run this with the real emails, *before* those people sign up:
   ```sql
   insert into public.admin_emails (email) values
     ('westclovismonsters@gmail.com'),
     ('another.board.member@example.com');
   ```
   Anyone on this list becomes Board automatically when they sign up. Everyone else is approved in the app.
4. **Load the 2026 test rosters.** Run `seed-2026-private.sql` from the project files. It has kids' names, so it stays out of GitHub.
5. **Point logins back to the app.** Go to Authentication, then URL Configuration:
   - Site URL: `https://westclovismonsters.github.io/monsters-2027/`
   - Redirect URLs: add the same address.
6. **Send sign-up emails from the Monsters Gmail.** Supabase's built-in email only reaches your own team and about 2 emails an hour, so parents won't get confirmation emails without this. Go to Authentication, then Emails, then SMTP Settings, and turn on Custom SMTP:
   - Host `smtp.gmail.com`, port `587`
   - Username `westclovismonsters@gmail.com`
   - Password: a Google **App Password** (Google Account, then Security, then 2-Step Verification, then App passwords). It's not the normal Gmail password.
   - Sender name `West Clovis Monsters`
   Then under Authentication, then Rate Limits, raise the email limit (for example to 100 an hour).
7. **Connect the app.** Under Project Settings, then API, copy the **Project URL** and the **anon public** key into `SUPABASE_URL` and `SUPABASE_ANON_KEY` at the top of the logins section in `js/app.js`. The anon key is meant to be public. **Never** put the `service_role` key in the app or send it to anyone.

## How Access Works

| Who | Sees |
| --- | --- |
| Not signed in | Registration only |
| Pending or Denied | Registration plus a waiting screen |
| Parent | Everything for parents, including rosters, headshots and chat links |
| Coach | Parent pages plus coach pages |
| Board | Everything, plus Board Admin |

- Rosters, headshots and GroupMe links live in Supabase behind database rules, so they aren't in the public code.
- Headshots are in a private storage bucket. The app gets short-lived links only for approved logins.
- A parent can upload a headshot only for athletes the board has linked to their login (Board Admin, then Linked Athletes). The upload on NSID Docs goes straight onto the roster.
- Board members can't change their own account, so nobody locks themselves out by accident.
