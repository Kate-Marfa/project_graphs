const subtitle = document.querySelector(".subtitle");
subtitle.textContent = `Currently, we have ${countries_data.length} countries`;

const buttonPopulation = document.querySelector(".population");
const buttonLanguages = document.querySelector(".languages");

let graphTitle = document.querySelector(".graph-title");
const graphs = document.querySelector(".graphs");
const graphWrapper = document.querySelector(".graph-wrapper");

buttonPopulation.addEventListener("click", () => {
  graphTitle.textContent = "10 Most populated countries in the world";

  graphWrapper.innerHTML = "";

  let allPopulation = 0;

  for (let country of countries_data) {
    allPopulation += country.population;
  }

  const worldRow = document.createElement("div");
  worldRow.classList.add("row");

  const worldName = document.createElement("span");
  worldName.classList.add("name");
  worldName.textContent = "World";

  const barWrapper = document.createElement("div");
  barWrapper.classList.add("bar-wrapper");

  const worldBar = document.createElement("div");
  worldBar.classList.add("bar");

  worldBar.style.setProperty("--width", "100%");

  const worldValue = document.createElement("span");
  worldValue.classList.add("value");
  worldValue.textContent = allPopulation.toLocaleString();

  barWrapper.appendChild(worldBar);

  worldRow.appendChild(worldName);
  worldRow.appendChild(barWrapper);
  worldRow.appendChild(worldValue);

  graphWrapper.appendChild(worldRow);

  const top10 = countries_data
    .sort((a, b) => b.population - a.population)
    .slice(0, 10);

  top10.forEach((country) => {
    const percent = ((country.population * 100) / allPopulation).toFixed(2);

    const row = document.createElement("div");
    row.classList.add("row");

    const name = document.createElement("span");
    name.classList.add("name");
    name.textContent = country.name;

    const barWrapper = document.createElement("div");
    barWrapper.classList.add("bar-wrapper");

    const bar = document.createElement("div");
    bar.classList.add("bar");

    bar.style.setProperty("--width", percent + "%");

    const value = document.createElement("span");
    value.classList.add("value");
    value.textContent = country.population.toLocaleString();

    barWrapper.appendChild(bar);
    row.appendChild(name);
    row.appendChild(barWrapper);
    row.appendChild(value);

    graphWrapper.appendChild(row);
  });
});

buttonLanguages.addEventListener("click", () => {
  graphTitle.textContent = "10 Most spoken countries in the world";

  graphWrapper.innerHTML = "";

  let allLanguages = [];
  for (let country of countries_data) {
    allLanguages.push(...country.languages.flat());
  }

  const languageCount = new Map();

  allLanguages.forEach((lang) => {
    const currentCount = languageCount.get(lang) || 0;
    languageCount.set(lang, currentCount + 1);
  });

  const sortedList = Array.from(languageCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  sortedList.forEach((lang) => {
      const percent = ((lang[1] * 100) / languageCount.size).toFixed(2);
      
      const row = document.createElement('div');
      row.classList.add('row');

      const name = document.createElement("span");
      name.classList.add("name");
      name.textContent = lang[0];
      
      const barWrapper = document.createElement("div");
      barWrapper.classList.add("bar-wrapper");

      const bar = document.createElement("div");
      bar.classList.add("bar");

      bar.style.setProperty('--width', percent + '%');

      const value = document.createElement("span");
      value.classList.add("value");
      value.textContent = lang[1];

      barWrapper.appendChild(bar);

      row.appendChild(name);
      row.appendChild(barWrapper);
      row.appendChild(value);

      graphWrapper.appendChild(row);
  });
});
