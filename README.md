# Eleventy Blog with Lipson CSS

A modern, responsive blog built with Eleventy and styled with a custom Lipson CSS framework.

## Features

- **3 Blog Posts** with metadata, title images, and dates
- **Responsive Design** using custom Lipson CSS framework
- **Modern UI** with clean typography and beautiful gradients
- **SEO Friendly** with proper meta tags and semantic HTML
- **Fast Performance** with static site generation

## Blog Posts

1. **Getting Started with Eleventy** (January 15, 2024)
   - Introduction to Eleventy static site generator
   - Installation and basic configuration
   - Your first template

2. **Styling with Lipson CSS Framework** (January 20, 2024)
   - Overview of the Lipson CSS framework
   - Key features and components
   - Best practices for styling

3. **Building a Blog with Eleventy** (January 25, 2024)
   - Complete guide to creating a blog
   - Project structure and collections
   - Template development and deployment

## Project Structure

```
src/
├── _includes/          # Layout templates
│   ├── base.njk       # Base layout
│   └── post.njk       # Blog post layout
├── posts/             # Blog post markdown files
│   ├── getting-started-with-eleventy.md
│   ├── styling-with-lipson.md
│   └── building-a-blog-with-eleventy.md
├── css/               # Stylesheets
│   ├── lipson.css     # Custom Lipson CSS framework
│   └── style.css      # Custom styles
├── images/            # Blog post images
├── index.njk          # Homepage
└── posts.njk          # Blog listing page
```

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm

### Installation

1. Clone or download this project
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run serve
```

The site will be available at `http://localhost:8080`

### Building for Production

Build the static site:
```bash
npm run build
```

The built site will be in the `_site` directory.

## Customization

### Adding New Blog Posts

1. Create a new markdown file in the `src/posts/` directory
2. Add front matter with metadata:
   ```markdown
   ---
   layout: post.njk
   title: "Your Post Title"
   date: 2024-01-30
   author: "Your Name"
   titleImage: "/images/your-image.jpg"
   excerpt: "Brief description of the post"
   ---
   ```
3. Write your content in markdown

### Styling

The site uses a custom Lipson CSS framework located in `src/css/lipson.css`. You can:

- Modify the framework variables
- Add custom styles in `src/css/style.css`
- Override component styles

### Layouts

- `base.njk` - Main layout with header, navigation, and footer
- `post.njk` - Individual blog post layout

## Technologies Used

- **Eleventy** - Static site generator
- **Nunjucks** - Template engine
- **Markdown** - Content format
- **Custom Lipson CSS** - Styling framework
- **SVG** - Title images

## Deployment

This static site can be deployed to any static hosting service:

- **Netlify** - Drag and drop the `_site` folder
- **Vercel** - Connect your Git repository
- **GitHub Pages** - Push to a GitHub repository
- **Any static hosting** - Upload the `_site` contents

## License

MIT License - feel free to use this project as a starting point for your own blog!
