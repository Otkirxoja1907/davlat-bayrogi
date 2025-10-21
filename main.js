const input = document.querySelector("input");
const dataWrapper = document.querySelector("#data");
const toggleBtn = document.querySelector(".toggle-theme");

const urlAll = "https://restcountries.com/v3.1/all?fields=languages,name,capital,flags,region";
let allCountries = [];

async function getAllCountries() {
  try {
    const res = await fetch(urlAll);
    const data = await res.json();

    if (!Array.isArray(data)) {
      throw new Error("API noto‘g‘ri ma’lumot yubordi 😕");
    }

    allCountries = data;
    renderCountries(allCountries);
  } catch (err) {
    dataWrapper.innerHTML = `<p style="color:red;">Xatolik: ${err.message}</p>`;
  }
}


input.addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase().trim();

  if (!query) {
    renderCountries(allCountries);
    return;
  }

  const filtered = allCountries.filter((country) =>
    country.name.common.toLowerCase().includes(query)
  );

  if (filtered.length === 0) {
    dataWrapper.innerHTML = `<p style="color:yellow;">Bunday davlat topilmadi 😕</p>`;
  } else {
    renderCountries(filtered);
  }
});


function renderCountries(data) {
  if (!Array.isArray(data)) {
    dataWrapper.innerHTML = `<p style="color:red;">Ma'lumot noto‘g‘ri formatda keldi 😕</p>`;
    return;
  }

  dataWrapper.innerHTML = data
    .map(
      (country) => `
      <div class="country-card">
        <img src="${country.flags.svg}" alt="${country.name.common} flag">
        <h3>${country.name.common}</h3>
        <p><b>Poytaxt:</b> ${country.capital ? country.capital[0] : "Noma'lum"}</p>
        <p><b>Hudud:</b> ${country.region}</p>
      </div>
    `
    )
    .join("");
}

toggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("light");

      if (document.body.classList.contains("light")) {
        toggleBtn.textContent = "Light Mode";
      } else {
        toggleBtn.textContent = "Dark Mode";
      }
    })


getAllCountries();
