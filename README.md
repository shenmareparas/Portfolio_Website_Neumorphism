<h1 align="center">Paras Shenmare · Neumorphic Portfolio</h1>

<p align="center">
  <a href="https://shenmareparasold.vercel.app/">Live portfolio</a> ·
  <a href="https://shenmareparasold.vercel.app/#projects">Projects</a> ·
  <a href="ParasResume.pdf">Résumé PDF</a>
</p>

A single-page portfolio showcasing my projects, skills and experience. Soft shadows give the cards and controls a raised appearance. The site follows your device’s color scheme and lets you switch between light and dark themes.

[![Portfolio home page introducing Paras Shenmare](https://github.com/shenmareparas/Portfolio_Website_Neumorphism/assets/112749923/9504448d-498f-4c37-96aa-9b61cc78237f)](https://shenmareparasold.vercel.app/)

## Explore the site

- Browse the project gallery and open individual projects to see more of my work.
- Read my résumé and browse testimonials about Android and game development.
- On desktop, move the pointer over links and buttons to see the custom cursor respond.

<details>
<summary>View all five section previews</summary>

| Skills and services | Projects |
| --- | --- |
| [![Skills and services](https://github.com/shenmareparas/Portfolio_Website_Neumorphism/assets/112749923/391e7d35-c073-4a75-8664-758e74f32495)](https://github.com/shenmareparas/Portfolio_Website_Neumorphism/assets/112749923/391e7d35-c073-4a75-8664-758e74f32495) | [![Project gallery](https://github.com/shenmareparas/Portfolio_Website_Neumorphism/assets/112749923/97451e54-5587-43c7-a331-592ef85ecbb7)](https://github.com/shenmareparas/Portfolio_Website_Neumorphism/assets/112749923/97451e54-5587-43c7-a331-592ef85ecbb7) |
| **Résumé** | **Testimonials** |
| [![Résumé section](https://github.com/shenmareparas/Portfolio_Website_Neumorphism/assets/112749923/11067922-2209-484f-9676-9a9d387d927b)](https://github.com/shenmareparas/Portfolio_Website_Neumorphism/assets/112749923/11067922-2209-484f-9676-9a9d387d927b) | [![Testimonial carousel](https://github.com/shenmareparas/Portfolio_Website_Neumorphism/assets/112749923/207aa54c-a8fc-4791-9787-954acd33ad13)](https://github.com/shenmareparas/Portfolio_Website_Neumorphism/assets/112749923/207aa54c-a8fc-4791-9787-954acd33ad13) |

[![Contact section](https://github.com/shenmareparas/Portfolio_Website_Neumorphism/assets/112749923/e648a916-c8c1-4d2b-9d5b-1688449e504b)](https://github.com/shenmareparas/Portfolio_Website_Neumorphism/assets/112749923/e648a916-c8c1-4d2b-9d5b-1688449e504b)

</details>

## Run locally

The repository includes the compiled CSS and JavaScript. With Python 3 installed, start a local server from the project directory.

```sh
git clone https://github.com/shenmareparas/Portfolio_Website_Neumorphism.git
cd Portfolio_Website_Neumorphism
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://127.0.0.1:8000/) and use the theme switcher to preview both palettes. Press `Ctrl+C` in the terminal to stop the server.

## Customize the portfolio

| What to change | Where to start |
| --- | --- |
| Introduction, projects and contact details | [index.html](index.html) and [project images](assets/images/projects) |
| Layout, typography and shadows | [Main stylesheet](assets/css/style.css) and Bootstrap |
| Device color preference and theme toggle | [theme.js](theme.js) |
| Pointer movement and hover effects | [cursor.js](cursor.js) and [cursor styles](assets/css/cursor.scss) |
| Navigation and carousel behavior | [Main JavaScript](assets/js/main.js) |

Before publishing a fork, replace the résumé PDF and its external link in `index.html`. The contact form posts to Google Apps Script. Point it to your own endpoint before testing submissions, and replace or remove the analytics and advertising identifiers.

## Contact

[Email Paras Shenmare](mailto:shenmareparas@gmail.com) or [open an issue](https://github.com/shenmareparas/Portfolio_Website_Neumorphism/issues).
