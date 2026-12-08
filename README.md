# 🔐 Members Only (The Odin Project)

This project is part of [The Odin Project](https://www.theodinproject.com/lessons/node-path-nodejs-members-only) curriculum.

The goal is to build a full-stack message board application using **Node.js, Express, PostgreSQL, EJS, and Passport.js**, focusing on authentication, authorization, database management, and server-side rendering.

**Live:** <link>https://members-only-project-mjby.onrender.com/<link>

**Missing:** Media queries that will be implemented next

---

## 🚀 Overview

Members Only is a message board where authenticated users can create and view messages.

The application implements user registration, login, and different levels of access depending on whether a user is a regular member or an administrator.

Users can view messages, while members have access to additional functionality. Administrators have permission to delete messages.

The project focuses on implementing authentication securely and managing user permissions on the server side.

---

## 🧩 Project Instructions

1. **Set up the application**
   - Create a Node.js application using Express.
   - Configure the necessary dependencies and project structure.
   - Set up EJS as the templating engine for rendering dynamic pages.

2. **Set up the database**
   - Create a PostgreSQL database to store users and messages.
   - Create the necessary database tables and relationships.
   - Store user information, including usernames, passwords, and membership status.
   - Store messages with their content, timestamps, and associated authors.

3. **Implement user registration**
   - Create a sign-up form where users can register.
   - Validate user input before submitting it to the database.
   - Hash passwords before storing them.
   - Prevent duplicate usernames or other invalid registrations.

4. **Implement user authentication**
   - Use **Passport.js** to handle user authentication.
   - Configure a local authentication strategy.
   - Implement login and logout functionality.
   - Use sessions to maintain authenticated users between requests.

5. **Implement message creation**
   - Allow users to submit messages.
   - Associate each message with its author.
   - Store messages in the PostgreSQL database.
   - Display messages dynamically using EJS templates.

6. **Implement membership functionality**
   - Create a form that allows authenticated users to become members.
   - Require users to enter a secret passcode.
   - Validate the passcode before updating their membership status.
   - Restrict access to member-only functionality.

7. **Implement administrator privileges**
   - Allow users to become administrators by entering an administrator passcode.
   - Store their administrator status in the database.
   - Restrict administrative functionality to authorized users.
   - Allow administrators to delete messages.

8. **Implement authorization**
   - Protect routes according to the user's authentication and membership status.
   - Ensure that only authorized users can access restricted functionality.
   - Handle unauthorized requests appropriately.

9. **Create the user interface**
   - Use EJS to render dynamic content from the database.
   - Display messages alongside their authors and timestamps.
   - Conditionally display content and actions depending on the user's permissions.
   - Create appropriate forms for registration, login, membership, and message submission.

10. **Deploy the application**
    - Host the PostgreSQL database using Neon.
    - Deploy the Express application using Render.
    - Configure environment variables for database credentials and other sensitive information.
    - Ensure the deployed application can connect to the production database.

---

## 😅 Struggles

One of the biggest challenges in this project was **styling dynamically populated pages**. Since the content was being retrieved from the database and rendered through EJS templates, getting the CSS to work consistently across pages with variable amounts of content required additional attention. Making sure the layouts remained structured and visually consistent regardless of the information being displayed took some trial and error.

Another significant challenge was understanding **Passport.js and its authentication workflow**. The documentation can be quite general, and there are several steps involved in configuring authentication correctly. Understanding how everything fits together, particularly when combining Passport with Express validation middleware, was initially quite complicated.

One particularly tricky situation was combining Express validation chains with Passport's authentication process. I had to use a **custom authentication callback** receiving `(err, user, info)` to properly handle failed authentication. This also meant manually calling `req.login()` and handling the response and redirection inside the callback. Without this approach, my authentication logic wasn't behaving as expected and was allowing incorrect passwords through.

Understanding the relationship between validation, authentication, sessions, and redirects ultimately required quite a bit of research and debugging. However, working through these issues gave me a much better understanding of how authentication works behind the scenes in an Express application.

---

## 🎯 Learning Outcomes

- Building full-stack applications using **Node.js and Express**.
- Working with **PostgreSQL** and relational database structures.
- Implementing user authentication with **Passport.js**.
- Understanding sessions, cookies, and authentication strategies.
- Implementing authorization and role-based access control.
- Using **EJS** to render dynamic server-side content.
- Validating and sanitizing user input.
- Deploying applications using **Render** and **Neon**.

---
