const key = 'FD53XZFPP6GSSSG7NFAHD5LA7';

const url =
  'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/';

async function fetchDataFromAPI(url, key, location, unit) {
  try {
    const response = await fetch(
      url +
        `${location}?` +
        `unitGroup=${unit}` +
        '&include=current' +
        `&key=${key}` +
        '&contentType=json'
    );
    const data = await response.json();
    console.log(data);
    return data;
  } catch (err) {
    console.log(err);
  }
}

// fetchDataFromAPI(url, key);

async function returnObjectOfData(location, unit) {
  const data = await fetchDataFromAPI(url, key, location, unit);

  const timezone = data.timezone;

  const current = data.currentConditions;

  const condition = current.conditions;
  const datetime = current.datetime;
  const temperature = current.temp;
  const feelslike = current.feelslike;
  const humidity = current.humidity;
  const icon = current.icon;

  console.log({
    timezone,
    condition,
    datetime,
    temperature,
    feelslike,
    humidity,
    icon,
  });
  return {
    timezone,
    icon,
    condition,
    datetime,
    temperature,
    feelslike,
    humidity,
  };
}

function getWeatherFromInput() {
  const location = document.querySelector('#location').value;
  let unit = document.querySelector('#units').value;

  unit === 'C' ? (unit = 'metric') : (unit = 'us');

  const data = returnObjectOfData(location, unit);
  return data;
}

const button = document.querySelector('#submit');
button.addEventListener('click', async (e) => {
  e.preventDefault();
  clearTable();
  const data = await getWeatherFromInput();
  showWeather(data);
});

async function showWeather(data) {
  const row = document.querySelector('#data-row');
  for (let key in data) {
    const tableData = document.createElement('td');

    if (key === 'icon') {
      const icon = document.createElement('img');
      icon.src = `./icons/${data[key]}.svg`;

      const body = document.querySelector('body');
      body.className = '';
      body.classList.toggle(data[key]);

      tableData.insertAdjacentElement('beforeend', icon);
      row.insertAdjacentElement('beforeend', tableData);
      continue;
    }
    tableData.textContent = data[key];
    row.insertAdjacentElement('beforeend', tableData);
  }
}

function clearTable() {
  const dataRow = document.querySelector('#data-row');
  while (dataRow.firstChild) dataRow.removeChild(dataRow.firstChild);
}
