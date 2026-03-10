# Space Tourism Website

This project is a responsive multi-page website for a fictional space tourism company.

## Tech Stack

- **HTML5**: Semantic and accessible markup, adhering to the "Clean HTML Rule" for readable components.
- **Tailwind CSS**: Utility-first framework utilized for styling with a mobile-first approach. Custom configurations are managed via `tailwind.config.js`.
- **Vanilla JavaScript**: Handles interactivity such as mobile navigation toggles and dynamic content generation.
- **Lucide Icons**: Integrated via CDN for clean, modern SVG iconography throughout the UI.
- **PostCSS**: Used for processing Tailwind CSS.

## How it Works

1. **Static Multi-Page Architecture**: The project consists of individual HTML files for different routes (e.g., `index.html` for Home, `destination-mars.html` for Destinations, etc.).
2. **Styling Approach**: The design system relies on Tailwind CSS. Utility classes are either applied directly in the markup or extracted to custom CSS classes using the `@apply` directive to maintain clean HTML.
3. **Interactivity**: Vanilla JavaScript is embedded within the pages (or included as scripts) to manage UI state, such as opening and closing the mobile navigation drawer, and updating ARIA attributes for accessibility.
4. **Data Management**: A `generate-pages.js` node script can be used to dynamically generate the HTML pages for different entities (destinations, crew members, technologies) using the structured content provided in `data.json`.
5. **Testing**: The project includes automated UI/UX or functional tests through the TestSprite platform.
