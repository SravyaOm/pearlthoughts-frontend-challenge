# Satoru Foundation - Blog Platform Assignment

[cite_start]This project is a fully functional, dynamic blog platform built as part of the Web Developer assignment for the Satoru Foundation[cite: 2, 3]. [cite_start]The platform fetches and renders content directly from a database, featuring a complete admin interface for content management[cite: 4, 5].

## Features

* [cite_start]**Dynamic Homepage**: A homepage that lists all blog posts, displaying each post's title, a short description, and its publish date[cite: 8].
* [cite_start]**Individual Post Pages**: Each post has its own dedicated page accessible via a unique, dynamic route (e.g., `/posts/my-first-post`)[cite: 9].
* [cite_start]**Search Functionality**: The homepage includes a mechanism to search for posts by their title[cite: 14].
* **REST API**: A basic REST API is available to expose blog data.
    * [cite_start]`GET /api/blogs`: Returns a paginated list of all blog posts[cite: 18].
    * [cite_start]`GET /api/blogs/[slug]`: Returns the details of a single blog post[cite: 19].
* [cite_start]**Bonus: Admin Page**: A full-featured admin dashboard at the `/admin` route to Create, Read, Update, and Delete posts[cite: 32].
* [cite_start]**Bonus: Rich Text Editor**: The admin page integrates the `react-quill` rich-text editor for an enhanced writing and editing experience[cite: 33].

## Tech Stack

* **Framework**: Next.js
* **Styling**: Inline CSS
* **Database ORM**: Prisma
* **Database**: SQLite (for local development)
* **UI Library**: React

## Getting Started

Follow these instructions to set up and run the project on your local machine.

### 1. Prerequisites

Make sure you have the following installed:
* Node.js (v18 or later)
* npm

### [cite_start]2. Installation & Setup [cite: 24]

Clone the repository and install the necessary dependencies.

```bash
# 1. Clone the repository
git clone <YOUR_REPOSITORY_URL>

# 2. Navigate into the project directory
cd blog-platform

# 3. Install dependencies
npm install
```

### [cite_start]3. Environment Variables [cite: 26]

This project requires a database connection string.

1.  Create a new file named `.env` in the root of the project.
2.  Add the following line to the `.env` file. This configures Prisma to use a local SQLite database file.

    ```bash
    DATABASE_URL="file:./dev.db"
    ```

### [cite_start]4. Database Setup [cite: 26]

Initialize and seed the database with some sample posts.

```bash
# 1. Create the database schema and generate the Prisma Client
npx prisma migrate dev --name init

# 2. Add sample data to the database
# (Ensure the seed script is configured in package.json)
npx prisma db seed
```

### 5. Run the Application

Start the development server.

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

## Dependencies

[cite_start]A complete list of all project dependencies can be found in the `package.json` file[cite: 25].

## [cite_start]Disclosure of AI Tool Usage [cite: 27]

This project was developed with significant assistance from an AI tool, Google Gemini. The AI was used for:
* Generating boilerplate code for components and API routes.
* Debugging complex errors related to server-side rendering, database connectivity, and client-side state management.
* Providing code examples and best-practice solutions for implementing features like the admin panel and rich-text editor.

The development process was a collaborative conversation, with the AI acting as a programming assistant and debugger. [cite_start]Failure to disclose this would result in disqualification[cite: 28, 29].