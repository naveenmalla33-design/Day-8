# Day 8 — AI Prompt Log

## AI Exercise

### Prompt 1

**Prompt:**

> How do I create pages and navigation in a Next.js app? Show a simple example with Home and Employees pages and a nav bar.

**Purpose:**

To understand how to create multiple pages and navigate between them using Next.js.

**What I learned:**

- Next.js uses file-based routing.
- The `app` folder is used with the App Router.
- `page.js` creates a route.
- The `Link` component is used for internal navigation.
- Shared navigation can be placed in `layout.js`.

---

## Prompt 2

**Prompt:**

> I am using Next.js 16 with the App Router. Show me how to create a Home page and an Employees page with a shared navigation bar using the Link component. Give exact file paths and keep it minimal and runnable.

**Purpose:**

To make sure the AI response matches the Next.js version and router being used in my project.

**What I verified:**

- The project uses the App Router.
- Pages are inside the `app` folder.
- `Link` is used for internal navigation.
- File locations are correct.
- The code runs without errors.

---

## Prompt 3

**Prompt:**

> How can I move my EmployeeCard React component into a Next.js App Router project and render an employee list on the Employees page?

**Purpose:**

To understand how to reuse components from my previous React exercises inside Next.js.

**What I learned:**

- Reusable components can be stored in a `components` folder.
- Components can be imported into Next.js pages.
- Employee data can be rendered using `.map()`.
- Each employee should have a unique `key`.

---

## Prompt 4

**Prompt:**

> How do I add search and department filtering to an Employees page in Next.js using React state?

**Purpose:**

To bring the searchable employee list from Day 7 into my Next.js application.

**What I learned:**

- The Employees page needs `"use client"` when using React state.
- `useState` can store search and department values.
- The employee list can be derived using `.filter()`.
- Search and department filters can work together.
- A no-results message can be displayed when the filtered list is empty.

---

## AI Verification

Before using AI-generated code, I checked:

- [x] It matches my Next.js version.
- [x] It uses the App Router.
- [x] It uses `Link` for internal navigation.
- [x] File paths are correct.
- [x] The application runs without errors.
- [x] The employee search and filtering work correctly.

## Summary

AI helped me understand Next.js routing, navigation, project structure, reusable components, and state-based employee filtering. I also learned that AI-generated code should be checked carefully because it can sometimes mix the Pages Router and App Router.