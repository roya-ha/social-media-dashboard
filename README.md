# SocialPulse Dashboard

A responsive social media dashboard built with vanilla HTML, CSS and JavaScript. All data comes from the [JSONPlaceholder](https://jsonplaceholder.typicode.com) API.

**Live demo:** https://roya-ha.github.io/social-media-dashboard/

## Features

- **Posts Feed:** post cards with loading and error states
- **Users and Profiles:** user grid and profile pages with their posts
- **Post Details:** full post with its comments
- **Search and Filter:** by title and author, without refetching
- **Todo Dashboard:** counters and All / Completed / Pending filters

## Built with

HTML5, CSS3, JavaScript ES6+ (modules, `fetch`, `async/await`, event delegation). No frameworks or libraries. 

## Project structure
 
```
socialPulse-dashboard/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── app.js        # entry point: navigation and startup
│   ├── api.js        # all fetch requests
│   ├── ui.js         # loader, errors, avatars, view switching
│   ├── storage.js    # localStorage helpers
│   ├── posts.js      # feed, filters, pagination, details, favorites
│   ├── users.js      # users grid and profiles
│   ├── todos.js      # todo list, counters, filters
│   └── theme.js      # dark mode
└── assets/
   └── images/
       └── favicon.svg
```

 ## Credits
 
- Data: [JSONPlaceholder](https://jsonplaceholder.typicode.com)
- Icons: [Font Awesome](https://fontawesome.com)
- Photos: [Lorem Picsum](https://picsum.photos)
