# Paras Shenmare · Neumorphic portfolio

[Live demo](https://old.shenmareparas.tech/) · [Project gallery](https://old.shenmareparas.tech/#projects) · [Résumé PDF](ParasResume.pdf) · [MIT license](LICENSE)

My single-page portfolio built with HTML, CSS and JavaScript. Paired highlights and shadows give the cards and buttons a raised surface. Scroll from the introduction through my services, projects and work history to testimonials and contact details.

[![Light theme with a developer illustration, social links and skill icons](screenshots/home.webp)](https://old.shenmareparas.tech/)

## Project gallery

The site starts with your device’s color preference. Use the theme switcher to see how the same cards look against each background.

| Light theme | Dark theme |
| --- | --- |
| ![Pale raised cards for Pathwise, Review Desk and CodeLens AI](screenshots/light.webp) | ![The same three projects on charcoal cards](screenshots/dark.webp) |

## Run locally

The compiled styles and scripts are included. With Python 3 installed, run the following commands.

```sh
git clone https://github.com/shenmareparas/Portfolio_Website_Neumorphism.git
cd Portfolio_Website_Neumorphism
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://127.0.0.1:8000/). Try switching themes and hovering over links on desktop to see the custom cursor. Press `Ctrl+C` to stop the server.

## Customize the site

| Change | Files |
| --- | --- |
| Bio, project cards and contact details | [index.html](index.html) and [project images](assets/portfolio) |
| Typography, shadows and gallery layout | [style.css](assets/css/style.css) and [catalog.css](catalog.css) |
| Theme selection | [theme.js](theme.js) |
| Desktop pointer effects | [cursor.js](cursor.js) and [cursor.css](assets/css/cursor.css) |
| Navigation and carousels | [main.js](assets/js/main.js) |

**Before testing the contact form**, replace both the form action and the `scriptURL` value in `index.html` with your own Google Apps Script endpoint. Before publishing a fork, update the résumé PDF and its external link, then replace or remove the analytics and advertising identifiers.

[Email me](mailto:shenmareparas@gmail.com) · [Report an issue](https://github.com/shenmareparas/Portfolio_Website_Neumorphism/issues)
