# CASE STUDY: LCS App Redesign

## Quick Facts
- **Role:** Full Stack Software Engineer (sole designer and engineer on the project)
- **Company:** LearnCraft Spanish
- **Product:** The LCS App
- **Timeline:** 6 weeks from kickoff to release for every student (about 4 weeks of design and build, then 2 weeks of beta and revisions)
- **Team:** Me, our Founder (stakeholder and design reviewer), and a teammate who produced the walkthrough videos
- **Impact:** I redesigned the student app so the home screen sends each student to the practice that fits their stage in the course, and so the whole app is usable and enjoyable on a phone.

---

## Overview

The LCS App is a practice tool that LearnCraft Spanish students use alongside our course and their coach. It's where they drill the Spanish they're learning in the program. I redesigned the whole student-facing app, built it in our TypeScript/React frontend, ran a beta on the production URL, and released it to every student in six weeks.

## Problem

The app had been neglected, and it no longer matched the quality of the course it supported. Three things stood out:

- **It looked dated.** The visual design didn't represent the product, and our Founder wanted an app he could feature in marketing content.
- **Mobile was bad.** Many features were hard to use, or only usable, on desktop. The flashcard finder was the worst case. Its filters ran several screens tall on a phone, and the results list was hard to scroll through.
- **It didn't guide practice.** The home screen showed every tool as an equal button to every student, whether they were on lesson 3 or lesson 120.

**Goal:** Every part of the app had to work well on both mobile and desktop, and the experience had to help students learn rather than get in their way.

**Constraints:**
- Apply the company's updated brand and styleguide, which I didn't author
- Cover the entire student-facing app, not only selected screens
- Every screen had to work on mobile as well as desktop

## Process

### Discovery
The case for the redesign came from my own review of the existing app and from our Founder's goal of having an app worth showing off. I went through the student experience screen by screen and focused on where it broke down on a phone and where students had no clear next step.

### Scope and design
I decided which screens to redesign: all of the student-facing ones. I designed each screen in the updated brand system and walked our Founder through the designs before building anything. He gave feedback and asked for changes, I revised, and then I built. Having a stakeholder involved this early meant the product decisions were settled before any code was written.

### Building the beta gate
I wanted real students using the new app on the real URL before anyone was forced onto it. So I added a beta-tester flag to the user record in the backend. The React app read that flag and rendered either the old flows and routes or the new ones. That gave us one app and one URL, with two experiences during the beta window.

### Beta
Students volunteered through our community Slack channel. For two weeks I sent feedback surveys and talked directly with testers about anything that confused them or broke. Most reports were small UI bugs, and we fixed them in the first week.

The beta wasn't a go/no-go gate. Its main purpose was to find out whether the walkthrough videos we'd made were enough to help students adjust to the new experience. Catching bugs early was a bonus.

### Release
After two weeks there were no blockers and every reported bug was fixed, so we released the new app to every student.

## Solution

### 1. A home screen that knows where you are in the course
**Before:** Every tool was listed as a button, and every student saw the same list.
**After:** The home screen picks one primary call to action based on the student's current lesson. All the other tools are still one tap away.

What helps a student most changes as they move through the program:

| Lesson range | Where the student is | Call to action |
|---|---|---|
| ~1–10 | New to the program, no collected flashcards yet | Official quiz for their current lesson |
| 11–25 | Has the fundamentals and some collected flashcards | Quiz of their collected flashcards (recommended daily) |
| 26–50 | Starting to see what they personally need to work on | Custom quiz setup, text quiz preselected: a random set from their current lesson plus any vocabulary tags they choose |
| 50+ | Focused on pronunciation and comprehension | Custom quiz setup, audio quiz and speaking mode preselected (listening is the other option) |

Each call to action opens the setup screen with the recommended practice already selected, and the student can change any of it. The quiz types already existed. The redesign put the right one in front of each student at the right time.

`[IMAGE: Old home screen beside the new home screen]`

### 2. Faster filtering for flashcards and custom quizzes
Finding flashcards and building custom quizzes both use the same filters: vocabulary tags, course, and lesson range. Those filters already existed, but they were painful to use. Picking a lesson meant scrolling through a dropdown of 250 entries.

I rebuilt the lesson picker to be scrollable and searchable. A student can now type "117" and jump straight to lesson 117.

`[IMAGE: New quiz setup menu on desktop]`

### 3. Mobile across the whole app
I made every part of the app work well on a phone. On mobile, the flashcard finder's filters now fit on one screen instead of several, and I cleaned up the results UI so it's easy to scroll and scan.

`[IMAGE: A quiz on mobile]`

### 4. Keyboard controls in every quiz mode
I improved keyboard controls across all quiz modes and added a legend inside each quiz so students can see the controls without leaving the quiz.

### 5. Walkthroughs inside the app
A link at the bottom of the home screen opens an in-app page of walkthrough videos. A teammate produced three unlisted YouTube videos for it: navigating the app (for first-time users), using custom quizzes and filtering, and our recommended daily and weekly practice routine. I built the link and the page, and they shipped with the redesign.

## Results

- **The whole app is usable and enjoyable on mobile,** including the flashcard finder, which used to be one of the hardest screens to use on a phone.
- **Quality-of-life fixes:** Finding a lesson went from scrolling a 250-item dropdown to typing a number.
- **Better keyboard controls** in every quiz mode, with an in-quiz legend.
- **Shipped to every student in 6 weeks,** with all reported beta bugs fixed before release.
- **Strong reception:** Beta testers loved the new app, and multiple customers reached out to our team to thank us for the improved experience.

## Learnings

### What worked
- **Reviewing designs with the Founder before building.** Having the stakeholder shape the designs up front meant I wasn't rebuilding screens after they were coded.
- **A flag-based beta on the production URL.** Real students used the new app in the real environment, and nobody was forced onto it before it was ready.
- **Designing around where the student is.** A home screen that changes with the student's lesson does more for them than a menu of equal options.
- **Fixing small bugs before full release.** Getting through the small bugs in the first week of beta meant every student switched over to a stable app.

### What I'd do differently
`[TODO: add one honest reflection, or remove this subsection]`

---

## Visual Asset List
1. Old home screen (every tool as a button)
2. New home screen (lesson-based call to action)
3. New quiz setup menu on desktop
4. A quiz on mobile
