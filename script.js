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
  let navContainer = document.querySelector(".mammals-nav");

  data.records.forEach((rec) => {
    navContainer.innerHTML += `
    <a 
    class="list-group-item list-group-item-action"
    data-bs-toggle="tab"
    href="#list-mammals"
    role="tab"
    aria-controls="list-mammals"
    onclick="loadMammals('${rec.fields.scientificName}')"
    >${rec.fields.commonName}</a>
    `
  })
}

async function loadMammals(id) {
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
    if (id == rec.fields.scientificName) {
      container.children[0].children[0].src = `${rec.fields.image[0].url}`;
      container.children[0].children[1].textContent = `${rec.fields.scientificName}`;
      container.children[2].textContent = `${rec.fields.commonName}`;
      container.children[3].textContent = `${rec.fields.generalDescription}`;
      container.children[5].textContent = `${rec.fields.habitatPreference}`;
      container.children[7].textContent = `${rec.fields.impacts}`;
    }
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
  let navContainer = document.querySelector(".birds-nav");

  data.records.forEach((rec) => {
    navContainer.innerHTML += `
    <a 
    class="list-group-item list-group-item-action"
    data-bs-toggle="tab"
    href="#list-birds"
    role="tab"
    aria-controls="list-birds"
    onclick="loadBirds('${rec.fields.scientificName}')"
    >${rec.fields.commonName}</a>
    `
  })
}

async function loadBirds(id) {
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
    if (id == rec.fields.scientificName) {
      container.children[0].children[0].src = `${rec.fields.image[0].url}`;
      container.children[0].children[1].textContent = `${rec.fields.scientificName}`;
      container.children[2].textContent = `${rec.fields.commonName}`;
      container.children[3].textContent = `${rec.fields.generalDescription}`;
      container.children[5].textContent = `${rec.fields.habitatPreference}`;
      container.children[7].textContent = `${rec.fields.impacts}`;
    }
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
  let navContainer = document.querySelector(".fishes-nav");

  data.records.forEach((rec) => {
    navContainer.innerHTML += `
    <a 
    class="list-group-item list-group-item-action"
    data-bs-toggle="tab"
    href="#list-fishes"
    role="tab"
    aria-controls="list-fishes"
    onclick="loadFish('${rec.fields.scientificName}')"
    >${rec.fields.commonName}</a>
    `
  })
}

async function loadFish(id) {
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
    if (id == rec.fields.scientificName) {
      container.children[0].children[0].src = `${rec.fields.image[0].url}`;
      container.children[0].children[1].textContent = `${rec.fields.scientificName}`;
      container.children[2].textContent = `${rec.fields.commonName}`;
      container.children[3].textContent = `${rec.fields.generalDescription}`;
      container.children[5].textContent = `${rec.fields.habitatPreference}`;
      container.children[7].textContent = `${rec.fields.impacts}`;
    }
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
  let navContainer = document.querySelector(".reptiles-nav");

  data.records.forEach((rec) => {
    navContainer.innerHTML += `
    <a 
    class="list-group-item list-group-item-action"
    data-bs-toggle="tab"
    href="#list-reptiles"
    role="tab"
    aria-controls="list-reptiles"
    onclick="loadReptiles('${rec.fields.scientificName}')"
    >${rec.fields.commonName}</a>
    `
  })
}

async function loadReptiles(id) {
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
    if (id == rec.fields.scientificName) {
      container.children[0].children[0].src = `${rec.fields.image[0].url}`;
      container.children[0].children[1].textContent = `${rec.fields.scientificName}`;
      container.children[2].textContent = `${rec.fields.commonName}`;
      container.children[3].textContent = `${rec.fields.generalDescription}`;
      container.children[5].textContent = `${rec.fields.habitatPreference}`;
      container.children[7].textContent = `${rec.fields.impacts}`;
    }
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
  let navContainer = document.querySelector(".amphibians-nav");

  data.records.forEach((rec) => {
    navContainer.innerHTML += `
    <a 
    class="list-group-item list-group-item-action"
    data-bs-toggle="tab"
    href="#list-amphibians"
    role="tab"
    aria-controls="list-amphibians"
    onclick="loadAmphibians('${rec.fields.scientificName}')"
    >${rec.fields.commonName}</a>
    `
  })
}

async function loadAmphibians(id) {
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
  console.log("Temple");
  let container = document.getElementById("list-amphibians");

  data.records.forEach((rec) => {
    console.log(rec.fields.scientificName);
    console.log(id);
    console.log(container.children[2]);
    if (id == rec.fields.scientificName) {
      container.children[0].children[0].src = `${rec.fields.image[0].url}`;
      container.children[0].children[1].textContent = `${rec.fields.scientificName}`;
      container.children[2].textContent = `${rec.fields.commonName}`;
      container.children[3].textContent = `${rec.fields.generalDescription}`;
      container.children[5].textContent = `${rec.fields.habitatPreference}`;
      container.children[7].textContent = `${rec.fields.impacts}`;
    }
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
  let navContainer = document.querySelector(".invertebrates-nav");

  data.records.forEach((rec) => {
    navContainer.innerHTML += `
    <a 
    class="list-group-item list-group-item-action"
    data-bs-toggle="tab"
    href="#list-invertebrates"
    role="tab"
    aria-controls="list-invertebrates"
    onclick="loadInvertebrates('${rec.fields.scientificName}')"
    >${rec.fields.commonName}</a>
    `
  })
}

async function loadInvertebrates(id) {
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
    if (id == rec.fields.scientificName) {
      container.children[0].children[0].src = `${rec.fields.image[0].url}`;
      container.children[0].children[1].textContent = `${rec.fields.scientificName}`;
      container.children[2].textContent = `${rec.fields.commonName}`;
      container.children[3].textContent = `${rec.fields.generalDescription}`;
      container.children[5].textContent = `${rec.fields.habitatPreference}`;
      container.children[7].textContent = `${rec.fields.impacts}`;
    }
  });
}


getMammals();
getBirds();
getReptiles();
getAmphibians();
getFish();
getInvertebrates();