---
title: Cloud To-Do List
short: To-do list
summary: A web app where you create an account and keep a task list that updates live and is stored online.
finding: Sign-in, storage and live updates, with no server of my own to run.
kind: Web app, cloud computing
tech: [JavaScript, HTML, CSS, Firebase Authentication, Cloud Firestore]
order: 3
repo: https://github.com/ABarqawi9/Cloud-Computing-To-Do-List
demo: https://abarqawi9.github.io/Cloud-Computing-To-Do-List/
formation: todo
caption: A drawing of a task list, with one task done.
figure:
  src: ../../assets/cloud-to-do.png
  alt: The app’s first screen, with email and password fields and buttons to register or log in.
  caption: The live app’s sign-in screen.
---

## The idea

A to-do list is a small app that still needs the parts most web apps need: accounts, saved data, and a screen that keeps up with changes.

## How it works

The page is plain HTML, CSS and JavaScript, hosted on GitHub Pages. It talks directly to two Firebase services:

- **Firebase Authentication** creates accounts and signs people in.
- **Cloud Firestore** stores the tasks. Each one is saved with the ID of the person who added it.

After you log in, the app listens for changes to your tasks. When you add or delete one, the list redraws by itself.

```js
db.collection("tasks")
  .where("uid", "==", user.uid)
  .onSnapshot(snapshot => {
    // redraw the list
  });
```

## Design choice

I used Firebase instead of writing a server. There's less to build and host, but the app depends on Google's service and on its access rules being right.

## What I'd do next

- Mark tasks as done instead of only deleting them.
- Keep people signed in on the list after they refresh the page.
- Show errors on the page instead of in pop-up alerts.
