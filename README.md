The Midnight Chronicle

A cinematic, editorial-style mystery news website inspired by vintagenewspapers, investigative journalism, and the atmosphere of a city aftermidnight.

🔗 Live Demo: https://sindhuanand233672.github.io/MidnightChronicle/

Overview

The Midnight Chronicle is a responsive front-end web project builtwith HTML, CSS, and JavaScript.

The website presents fictional investigative stories through anewspaper-inspired interface, combining a dark cinematic hero section,editorial typography, animated news ticker, interactive story modal,light/dark theme switching, scroll reveal animations, parallax movement,and interactive image effects.

Features

🌙 Light / Dark Mode --- Switch between the paper-inspired lighttheme and a dark cinematic theme.

📰 Breaking News Ticker --- Continuously scrolling headlinestrip for a newspaper-style feel.

🎬 Cinematic Hero Section --- Full-screen hero with backgroundimagery, fog animation, typography, and entrance animation.

🔎 Featured Investigation --- Highlights the main fictionalinvestigation with a dedicated story section.

📖 Interactive Story Modal --- Opens the complete featured storywithout leaving the page.

🎙️ Exclusive Interview Section --- Presents an investigativeinterview in an editorial layout.

🗂️ Case File Archive --- Image-based archive with hover and 3Dmovement effects.

✨ Scroll Reveal Animations --- Sections animate into view asthe user scrolls.

🖱️ Interactive Hover Effects --- Buttons, images, and archivecards respond to user interaction.

📱 Responsive Layout --- Adapts the main content layout forsmaller screens.

🎨 Custom Editorial Typography --- Uses Cinzel, CormorantGaramond, and Special Elite from Google Fonts.

Technologies Used

HTML5 --- Semantic page structure and content sections

CSS3 --- Layout, responsive design, themes, transitions,animations, modal styling, and visual effects

JavaScript (Vanilla JS) --- Theme switching, scroll reveal,modal interaction, parallax scrolling, card interaction, and buttoneffects

Google Fonts --- Cinzel, Cormorant Garamond, and Special Elite

GitHub Pages --- Deployment and hosting

Project Structure

MidnightChronicle/
│
├── index.html
├── style.css
├── script.js
│
├── hero.jpg
├── feature.jpg
├── interview.jpg
├── gallery1.jpg
├── gallery2.jpg
├── gallery3.jpg
└── paper.jpg

Key Interactive Elements

Theme Toggle

The theme button toggles a dark class on the document body. CSS rulesthen update the background, text, sections, buttons, and footer tocreate the dark version of the newspaper design.

Story Modal

Clicking Read Full Story opens an overlay containing the completefictional investigation. The modal can be closed using the close buttonor by clicking outside the story box.

Scroll Reveal

Sections marked with the .reveal class start slightly below theirfinal position and become visible when they enter the viewport.

Parallax Hero

The hero background position changes according to the page's scrollposition to create a subtle depth effect.

Interactive Archive Cards

The case-file images respond to mouse movement with a small 3D rotationand scale effect, then smoothly return to their original position whenthe pointer leaves.

Design Approach

The visual direction follows a midnight investigative newspaperconcept:

Warm paper tones for the main editorial sections

Black and charcoal tones for cinematic contrast

Large serif headlines inspired by print journalism

Muted imagery and atmospheric backgrounds

Generous whitespace and editorial-style layouts

Motion used selectively to make the static newspaper concept feelinteractive

Running Locally

No build tools or package installation are required.

Clone the repository:

git clone https://github.com/Sindhuanand233672/MidnightChronicle.git

Open the project folder.

Open index.html in a browser.

For the best development experience, you can also use the LiveServer extension in VS Code.

Deployment

The project is deployed using GitHub Pages and is available at:

https://sindhuanand233672.github.io/MidnightChronicle/

What This Project Demonstrates

This project demonstrates practical front-end development skillsincluding:

Structuring a multi-section web page with HTML5

Creating responsive layouts with CSS Flexbox, Grid, and mediaqueries

Building light/dark themes with CSS classes

Adding CSS keyframe animations

Handling DOM events with vanilla JavaScript

Creating and controlling a modal interface

Implementing scroll-based interactions

Creating interactive hover and mouse-movement effects

Organizing static assets in a deployable GitHub repository

Future Improvements

Possible future enhancements include:

Adding individual article pages

Adding search and filtering for case files

Adding a functional archive/category system

Improving mobile navigation

Adding accessibility improvements such as richer image alt text andkeyboard-focused interactions

Adding a backend or content management system for dynamicallypublished stories

Author

Sindhu A

B.E. Artificial Intelligence and Machine Learning

"Where silence becomes headlines."
