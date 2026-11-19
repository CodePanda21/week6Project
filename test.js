console.log("connected");
async function getData() {
  let response = await fetch(
    "https://api.airtable.com/v0/appM020nr66jg8ZEK/Mammals",
    {
      method: "GET",
      headers: {
        Authentication:
          "Bearer EXAMPLE_TOKEN",
      },
    },
  );
  let data = await response.json();
  console.log(data);

  //   let container = document.getElementById("mammalPic");
  //   data.records.forEach(rec => {
  //     container.src = `${rec.fields.Image}`
  //   })
  // console.log("Testing");
}

getData();
