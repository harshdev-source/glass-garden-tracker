# Glass Garden Tracker

Build the frontend for a job application tracker using React. Use sample data only: no backend, database or login yet.

SCREENS
1. Home: a large "Paste job link" input with an "Autofill" button (simulate it with sample data), status summary cards (Applied, Interview, Offer, Rejected) and recent applications.
2. Applications: searchable, filterable cards. Grid on desktop, single column on mobile.
3. Add/Edit: company, job ID, job title, location, job type, salary, job description, job link, deadline, date applied, status, notes, and a resume upload (PDF/DOCX) for this application. All autofilled fields stay editable. If a detail is unknown, leave it blank.
4. Details: all job info, the attached resume's name with a download button, and a status timeline.

DESIGN: "Glass Garden"
- Minimal, calm and joyful, inspired by nature and art
- Frosted glass cards, subtle grain texture, soft organic gradient shapes in the background
- Background #FBF7EF, text #1F3A2E, main buttons #2F7D55
- Status colours: Applied #8EC9E8, Interview #F6C453, Offer #8FD6A8, Rejected #F29C8F
- Font: Plus Jakarta Sans, rounded corners, generous spacing
- One main action per screen, gentle hover and transition effects

QUALITY
- Mobile-first and fully responsive
- Readable contrast and visible keyboard focus
- Include empty, loading and error states
- Reusable components, clean folder structure, and keep sample data in one separate file so an API can replace it later

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/02b2af7f-5a2f-429e-912d-9b9df9e8336f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
