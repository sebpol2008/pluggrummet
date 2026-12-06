# Pluggrummet

Pluggrummet is a free study app for Swedish upper secondary school (gymnasiet). It has AI help, quizzes, lessons, formula sheets and reading sections for several courses, and more are added over time. The app itself is in Swedish.

App: https://sebpol2008.github.io/pluggrummet/

Pluggrummet is a **private hobby project**. It is not a company, a school or an official service.

---

## Disclaimer: read this before using the app

**You use Pluggrummet entirely at your own risk.**

- The app is provided **"as is" and "as available"**, without warranties of any kind, express or implied. There is no promise that it will always work, that it is free of errors, or that your data will be kept.
- **The creator of the app is not liable** for any damage or loss that results from using it. This includes, for example:
  - wrong answers from the AI, or errors in quizzes, lessons, formula sheets or reading sections
  - lower grades, missed assignments or other problems at school
  - cheating, plagiarism or breaking school rules by using AI-written text
  - lost data, such as chats, study packs, quiz results or texts
  - someone else using your Gemini API key or your Google account
  - outages, bugs or changes at Google, Firebase, GitHub or other services the app depends on
- **You are responsible** for what you write, what you upload and how you use the answers.
- The app may be changed, paused or shut down at any time without notice.

By using the app, you accept these terms.

---

## What is stored, and where?

| What | Where | Who can see it |
|---|---|---|
| Everything you do in the app | In the browser on your own device | Only whoever uses that device |
| Name, email, courses, levels, chapters read, quiz results, saved packs, chats and writing practice, **if you sign in** | Google Firebase, servers in Stockholm, Sweden | You, through the app. The person running the app has technical access as an administrator. |
| Your Gemini API key | On your device. In your account **only if you choose to tick that box.** | Same as above |
| What you write to the AI, and files you upload | Sent to **Google Gemini** to get an answer | Google. On the free tier, Google may use the content to improve its services, and it may be read by humans. |

**Your password never reaches the app.** Sign-in is handled by Google.

The database security rules make sure each signed-in person can only read and write their own data. No other user can see it.

## Risks you should know about

1. **The AI can be wrong.** Check important answers against your textbook, the answer key or your teacher.
2. **Never write anything private to the AI**, such as personal identity numbers, addresses, passwords, health information or details about other people.
3. **Follow your school's rules.** Do not hand in AI-written text as your own work.
4. **Keep your Gemini API key secret.** Anyone who has it can use your free quota.
5. **Protect your Google account** with two-step verification. It is the key to your data.
6. **Keep a copy of important texts somewhere else too.** Data in the app can be lost.

## Does it cost anything?

No. The app only uses free services: the Google Gemini free tier, the Firebase Spark plan and GitHub Pages. No payment card is connected. If a free quota runs out, that feature stops working until the quota resets. It never costs money.

## Your rights

- You can **sign out** at any time. Whatever is on your device stays there.
- You can **delete your account and all your data in the cloud** under *Inställningar → Konto och synk → Radera mitt konto*.
- You can delete everything on your device under *Inställningar → Radera all sparad data*.
- If you have questions, contact the person who gave you the link to the app.

## Services the app uses

- [Google Gemini API](https://ai.google.dev/), for AI answers
- [Google Firebase](https://firebase.google.com/), for sign-in and sync
- [GitHub Pages](https://pages.github.com/), which hosts the app
- Open-source libraries loaded from CDNs: MathJax, marked, DOMPurify, mammoth, JSZip and pptxgenjs
