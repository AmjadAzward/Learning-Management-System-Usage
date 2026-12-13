const filter = document.querySelector("select");
const colors = ["#6454eb", "#139b85", "#df812b", "#367bd9"];
function render() {
  const rows = survey.filter((r) => !filter.value || filter.value === r[0]);
  const n = rows.length;
  const sum = (i) => rows.reduce((s, r) => s + r[i], 0);
  const avg = (i) => +(sum(i) / n).toFixed(2);
  const cards = [
    [
      '<svg aria-hidden="true"><use href="assets/icons.svg#users"/></svg>',
      "Respondents",
      n,
      "",
    ],
    [
      '<svg aria-hidden="true"><use href="assets/icons.svg#log-in"/></svg>',
      "Weekly logins",
      avg(1),
      "avg",
    ],
    [
      '<svg aria-hidden="true"><use href="assets/icons.svg#clock"/></svg>',
      "Session length",
      avg(2),
      "min avg",
    ],
    [
      '<svg aria-hidden="true"><use href="assets/icons.svg#star"/></svg>',
      "Interface satisfaction",
      avg(3),
      "/ 5 avg",
    ],
  ];
  const count = (x) => rows.filter((r) => r[1] === x).length;
  const peak = Math.max(...rows.map((r) => count(r[1])));
  document.querySelector("#results").innerHTML =
    '<div class="grid">' +
    cards
      .map(
        ([icon, label, value, unit], i) =>
          `<article style="--c:${colors[i]}"><div class="label"><i>${icon}</i>${label}</div><strong>${value}</strong> ${unit}</article>`,
      )
      .join("") +
    "</div>" +
    `
<div class="charts"><article><h2>Weekly login frequency</h2>Respondents by number of logins
<div class="plot">${[0, 2, 4, 6, 8, 10].map((x) => `<div style="height:${(count(x) / peak) * 85}%"><b>${count(x)}</b><span>${x}</span></div>`).join("")}</div><center>Logins per week</center></article>
<article><h2>Devices used</h2>Students could select multiple devices
${["Laptop", "Mobile phone", "Tablet"].map((device, i) => `<div class="device" style="--c:${colors[i]}">${['<svg aria-hidden="true"><use href="assets/icons.svg#laptop"/></svg>', '<svg aria-hidden="true"><use href="assets/icons.svg#smartphone"/></svg>', '<svg aria-hidden="true"><use href="assets/icons.svg#tablet"/></svg>'][i]}${device}<b>${sum(i + 4)} &nbsp;·&nbsp; ${+((100 * sum(i + 4)) / n).toFixed(1)}%</b></div><div class="track"><div style="width:${(100 * sum(i + 4)) / n}%;background:${colors[i]}"></div></div>`).join("")}</article></div>`;
}
filter.onchange = render;
render();
document.querySelector("#files").innerHTML = [
  ["Study report", "Report Group 14.pdf", "PDF"],
  ["Questionnaire", "Quesionnaire.pdf", "PDF"],
  ["Presentation", "Slide.pptx", "PPTX"],
  ["Survey data", "Statistics Excel Sheet.xlsx", "XLSX"],
]
  .map(
    ([name, file, type], i) =>
      `<a download href="Research%20on%20LMS%20Usage/${encodeURIComponent(file)}" style="--c:${colors[i]}"><i>${['<svg aria-hidden="true"><use href="assets/icons.svg#file-text"/></svg>', '<svg aria-hidden="true"><use href="assets/icons.svg#clipboard-list"/></svg>', '<svg aria-hidden="true"><use href="assets/icons.svg#presentation"/></svg>', '<svg aria-hidden="true"><use href="assets/icons.svg#sheet"/></svg>'][i]}</i><div><b>${name}</b>${type}</div><svg aria-hidden="true"><use href="assets/icons.svg#download"/></svg></a>`,
  )
  .join("");
