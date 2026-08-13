# Day 8 Reflection — Next.js & Pages

## 109. How is Next.js different from plain React for me?

Next.js makes React development easier by providing features like file-based routing, layouts, and navigation. I learned that I can create pages by adding files inside the `app` folder instead of setting up routing separately.

I also learned how Next.js uses the `Link` component for navigation and how the App Router organizes the application.

---

## 110. What confused me about routing or structure?

At first, I was confused about how folders inside the `app` directory become routes. I also had some confusion about where components and pages should be placed.

After practicing, I understood that folders such as `employees` and `about` create routes like `/employees` and `/about`, while reusable components can be kept inside the `components` folder.

---

## 111. Did AI mix up router styles?

Yes, I learned that AI can sometimes mix the older Pages Router with the newer App Router. I checked that my project uses the **App Router** and that my pages are inside the `app` folder.

I also verified that internal navigation uses the Next.js `Link` component instead of a normal `<a>` tag.