async function getMammals() {
  let response = await fetch(
    "https://api.airtable.com/v0/appM020nr66jg8ZEK/Mammals",
    {
      method: "GET",
      headers: {
        Authorization:
          "Bearer patNPWl5dPbhz5Xzm.0359268db330f866acb31f7cceede461b8823dce5021844dc750ca8155ea883a",
      },
    },
  );
  let data = await response.json();
  let container = document.getElementById("list-mammals");

  data.records.forEach((rec) => {
    container.children[0].children[0].src = `${rec.fields.image[0].url}`;
    container.children[0].children[1].textContent = `${rec.fields.scientificName}`;
    container.children[2].textContent = `${rec.fields.commonName}`;
    container.children[3].textContent = `${rec.fields.generalDescription}`;
    container.children[5].textContent = `${rec.fields.habitatPreference}`;
    container.children[7].textContent = `${rec.fields.impacts}`;
  });
}

async function getBirds() {
  let response = await fetch(
    "https://api.airtable.com/v0/appM020nr66jg8ZEK/Birds",
    {
      method: "GET",
      headers: {
        Authorization:
          "Bearer patNPWl5dPbhz5Xzm.0359268db330f866acb31f7cceede461b8823dce5021844dc750ca8155ea883a",
      },
    },
  );
  let data = await response.json();
  let container = document.getElementById("list-birds");

  data.records.forEach((rec) => {
    container.children[0].children[0].src = `${rec.fields.image[0].url}`;
    container.children[0].children[1].textContent = `${rec.fields.scientificName}`;
    container.children[2].textContent = `${rec.fields.commonName}`;
    container.children[3].textContent = `${rec.fields.generalDescription}`;
    container.children[5].textContent = `${rec.fields.habitatPreference}`;
    container.children[7].textContent = `${rec.fields.impacts}`;
  });
}

async function getFish() {
  let response = await fetch(
    "https://api.airtable.com/v0/appM020nr66jg8ZEK/Fishes",
    {
      method: "GET",
      headers: {
        Authorization:
          "Bearer patNPWl5dPbhz5Xzm.0359268db330f866acb31f7cceede461b8823dce5021844dc750ca8155ea883a",
      },
    },
  );
  let data = await response.json();
  let container = document.getElementById("list-fishes");

  data.records.forEach((rec) => {
    container.children[0].children[0].src = `${rec.fields.image[0].url}`;
    container.children[0].children[1].textContent = `${rec.fields.scientificName}`;
    container.children[2].textContent = `${rec.fields.commonName}`;
    container.children[3].textContent = `${rec.fields.generalDescription}`;
    container.children[5].textContent = `${rec.fields.habitatPreference}`;
    container.children[7].textContent = `${rec.fields.impacts}`;
  });
}

async function getReptiles() {
  let response = await fetch(
    "https://api.airtable.com/v0/appM020nr66jg8ZEK/Reptiles",
    {
      method: "GET",
      headers: {
        Authorization:
          "Bearer patNPWl5dPbhz5Xzm.0359268db330f866acb31f7cceede461b8823dce5021844dc750ca8155ea883a",
      },
    },
  );
  let data = await response.json();
  let container = document.getElementById("list-reptiles");

  data.records.forEach((rec) => {
    container.children[0].children[0].src = `${rec.fields.image[0].url}`;
    container.children[0].children[1].textContent = `${rec.fields.scientificName}`;
    container.children[2].textContent = `${rec.fields.commonName}`;
    container.children[3].textContent = `${rec.fields.generalDescription}`;
    container.children[5].textContent = `${rec.fields.habitatPreference}`;
    container.children[7].textContent = `${rec.fields.impacts}`;
  });
}

async function getAmphibians() {
  let response = await fetch(
    "https://api.airtable.com/v0/appM020nr66jg8ZEK/Amphibians",
    {
      method: "GET",
      headers: {
        Authorization:
          "Bearer patNPWl5dPbhz5Xzm.0359268db330f866acb31f7cceede461b8823dce5021844dc750ca8155ea883a",
      },
    },
  );
  let data = await response.json();
  let container = document.getElementById("list-amphibians");

  data.records.forEach((rec) => {
    container.children[0].children[0].src = `${rec.fields.image[0].url}`;
    container.children[0].children[1].textContent = `${rec.fields.scientificName}`;
    container.children[2].textContent = `${rec.fields.commonName}`;
    container.children[3].textContent = `${rec.fields.generalDescription}`;
    container.children[5].textContent = `${rec.fields.habitatPreference}`;
    container.children[7].textContent = `${rec.fields.impacts}`;
  });
}

async function getInvertebrates() {
  let response = await fetch(
    "https://api.airtable.com/v0/appM020nr66jg8ZEK/Invertebrates",
    {
      method: "GET",
      headers: {
        Authorization:
          "Bearer patNPWl5dPbhz5Xzm.0359268db330f866acb31f7cceede461b8823dce5021844dc750ca8155ea883a",
      },
    },
  );
  let data = await response.json();
  let container = document.getElementById("list-invertebrates");

  data.records.forEach((rec) => {
    container.children[0].children[0].src = `${rec.fields.image[0].url}`;
    container.children[0].children[1].textContent = `${rec.fields.scientificName}`;
    container.children[2].textContent = `${rec.fields.commonName}`;
    container.children[3].textContent = `${rec.fields.generalDescription}`;
    container.children[5].textContent = `${rec.fields.habitatPreference}`;
    container.children[7].textContent = `${rec.fields.impacts}`;
  });
}

getMammals();
getBirds();
getReptiles();
getAmphibians();
getFish();
getInvertebrates();
