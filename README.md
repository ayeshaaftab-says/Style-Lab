# STYLE LAB

A six-page fashion styling website made for a university web project, using plain HTML, CSS and JavaScript only (no frameworks, no libraries, no backend).

## The six pages
| Page | File | What it does |
|---|---|---|
| Home | `index.html` | Full-screen 16:9 photo background (`images/home-bg.jpg`), shown without any fade, heading, tagline and an "Explore More" button (no box behind the text) |
| Fit Theory | `fit-theory.html` | 8 colour moods, gold / silver / rose gold tones, 4 colour-matching tips |
| Style Profile | `style-profile.html` | Choose Women / Men / Kids, pick clothes and colours, see a colour preview (saved in the browser) |
| Clock the Fit | `clock-the-fit.html` | 15 looks, filter buttons, Save Look button (visual only, nothing is stored) |
| Exclusive Styles | `exclusive-styles.html` | 6 locked looks (clear photos with a lock icon); "Unlock Premium" only shows a message box |
| Contact | `contact.html` | Feedback form with checking, then a thank-you message |

## Folder structure
```
Style-Lab/
├── index.html, fit-theory.html, style-profile.html,
│   clock-the-fit.html, exclusive-styles.html, contact.html
├── style.css          (all the design, shared by the six pages)
├── script.js          (all the JavaScript, shared by the six pages)
├── VIVA-GUIDE.md      (explanations and viva preparation)
└── images/
    ├── hanger.svg     (the hanger icon: logo + browser-tab icon)
    ├── fit-theory/    colour chart, metal textures, 60-30-10 pictures
    ├── style-profile/ one line drawing per clothing item
    ├── looks/         the 15 photos of Clock the Fit
    ├── exclusive/     exclusive-1.jpg ... exclusive-6.jpg (shown clearly, with a lock icon on top)
    └── unused/        images that the website does not use
```

## How to run
Open the folder in VS Code and use the Live Server extension on `index.html`, or just double-click `index.html`.
The fonts need internet (Google Fonts). Without internet the site still works with backup fonts.

## Image credit
The photos are collected style inspiration. Credit belongs to the original creators. Replace them with your own or licensed photos before publishing the site publicly.
