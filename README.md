<div align="center">

![LMS Insights banner](assets/banner.svg)

[![Live on Vercel](https://img.shields.io/badge/Live_on-Vercel-151C36?style=for-the-badge&logo=vercel)](https://lms-usage-research.vercel.app)
![Responses](https://img.shields.io/badge/Survey-40_students-6454EB?style=for-the-badge)
![Excel](https://img.shields.io/badge/Excel-Research_data-13866E?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)

**Explore how 40 NIBM students use their learning management system.**

[Live dashboard](https://lms-usage-research.vercel.app) | [Findings](#findings) | [Research files](#research-files) | [Excel guide](Excel-guide.md) | [Quick start](#quick-start) | [Deployment](#deployment)

</div>

---

## Findings

Students reported **4.25 logins per week** and an average session length of **17.25 minutes**. Two and four logins were equally common, with 11 respondents each.

[![Dashboard showing all courses](assets/dashboard.png)](https://lms-usage-research.vercel.app)

Choose Certificate, Diploma, HND or Degree to recalculate every metric and chart for that course.

| Device | Respondents | Share |
| :--- | ---: | ---: |
| Laptop | 33 | 82.5% |
| Mobile phone | 30 | 75% |
| Tablet | 5 | 12.5% |

> [!NOTE]
> Students could select several devices. Each percentage uses the number of respondents in the selected group as its denominator.

## Research files

| Resource | Contents |
| :--- | :--- |
| [Questionnaire](Research%20on%20LMS%20Usage/Quesionnaire.pdf) | Original survey questions |
| [Workbook](Research%20on%20LMS%20Usage/Statistics%20Excel%20Sheet.xlsx) | Responses and statistical analyses |
| [Group 14 report](Research%20on%20LMS%20Usage/Report%20Group%2014.pdf) | Research methods and findings |
| [Presentation](Research%20on%20LMS%20Usage/Slide.pptx) | Study slides |

## How it works

```mermaid
flowchart LR
    A[Excel Sheet1] -->|Static extract| B[assets/data.js]
    B --> C[app.js]
    D[Course selection] --> C
    C --> E[Metrics and charts]
    style A fill:#55e2be,color:#151c36
    style E fill:#6454eb,color:#fff
```

The dashboard uses questions 4, 5, 6, 11 and 8 from Sheet1. Each row in `assets/data.js` records course, weekly logins, session minutes, interface satisfaction and three device flags. Device matching ignores capitalization and treats “Tbale” as tablet.

> [!TIP]
> When changing the workbook, refresh the static extract, screenshot and findings together. The [Excel guide](Excel-guide.md) covers descriptive statistics, correlation, regression and t-tests.

## Quick start

Run this command from the repository root and open [localhost:8000](http://localhost:8000).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Deployment

Vercel serves the repository root as a static site. The connected GitHub repository deploys changes from `main`. No build command or environment variables are required.

The page uses `index.html`, `style.css` and `app.js`. The browser tab uses [icon.svg](assets/icon.svg). Interface icons come from [Lucide](assets/Lucide-LICENSE.txt).
