const aside = document.getElementById("aside");
const linksNavUl = document.getElementById("linksNavUl");
const closeSideIcon = document.getElementById("closeSideIcon");
const openSideIcon = document.getElementById("openSideIcon");
const container = document.getElementById("container");
const rowData = document.getElementById("rowData");
const loadingDiv = document.getElementById("loading");
const searchLink = document.getElementById("searchLink");
const categoryLink = document.getElementById("categoryLink");

const serchByNameInput = document.getElementById("serchByNameInput");
const serchByFirstLetterInput = document.getElementById(
  "serchByFirstLetterInput"
);
const searchSec = document.getElementById("searchSec");
const searchRowInputs = document.getElementById("searchRowInputs");
let categoriesArr = [];
// For Side Bar
{
  function openSideBar() {
    openSideIcon.classList.replace("d-block", "d-none");
    closeSideIcon.classList.replace("d-none", "d-block");
    aside.classList.add("open-side-anim");
    aside.classList.remove("close-side-anim");
    let delay = 100;
    for (let li of linksNavUl.children) {
      li.style.transitionDelay = delay + "ms";
      li.classList.add("show-links");
      delay += 100;
    }
  }
  openSideIcon.addEventListener("click", function () {
    openSideBar();
  });
  function closeSideBar() {
    aside.classList.remove("open-side-anim");
    aside.classList.add("close-side-anim");
    for (let li of linksNavUl.children) {
      li.style.transitionDelay = "0ms";
      li.classList.remove("show-links");
    }
    closeSideIcon.classList.replace("d-block", "d-none");
    openSideIcon.classList.replace("d-none", "d-block");
  }
  closeSideIcon.addEventListener("click", function () {
    closeSideBar();
  });
}

(async () => {
  loadingDiv.classList.replace("d-none", "d-flex");
  await getMeals("");
})();
async function getMeals(term) {
  closeSideBar();
  let res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${term}`
  );

  let data = await res.json();
  console.log(data.meals);
  await displayMeals(data.meals);
  loadingDiv.classList.replace("d-flex", "d-none");
}
async function displayMeals(mealsArr) {
  let mealsCartona = '<div class="row g-4" id="rowData">';
  if (!mealsArr || mealsArr.length === 0) {
    rowData.innerHTML = "<p class='text-center mt-3'>No meals found</p>";
    return;
  }
  for (let i = 0; i < mealsArr.length; i++) {
    mealsCartona += `
   <div class="col-md-3">
            <div class="inner">
              <div
                class="img-meal cursor-pointer position-relative rounded-3 overflow-hidden" onclick="getMealDetails('${mealsArr[i].idMeal}')"
              >
                <img src="${mealsArr[i].strMealThumb}" alt="meal-image" class="w-100" />
                <div
                  class="layer-meal bg-white text-black bg-opacity-75 position-absolute d-flex align-items-center px-5"
                >
                  <h3>${mealsArr[i].strMeal}</h3>
                </div>
              </div>
            </div>
          </div>
  `;
  }
  mealsCartona += "</div>";
  container.innerHTML = mealsCartona;
}
// ////////////////For Search
searchLink.addEventListener("click", function () {
  closeSideBar();
  showSearchPage();
});
function showSearchPage() {
  closeSideBar();
  searchRowInputs.classList.replace("d-none", "d-block");
  searchRowInputs.innerHTML = `
    <div class="row py-5">
          <div class="col-md-6">
            <input
              id="serchByNameInput"
              type="text"
              class="form-control"
              placeholder="Search By Name"
              aria-label="search By Name"
              oninput="getMeals(this.value)"
              
            />
          </div>
          <div class="col-md-6">
            <input
              id="serchByFirstLetterInput"
              type="text"
              maxlength="1" 
              class="form-control"
              placeholder="Search by First Letter"
              aria-label="search by First Letter"
              oninput="getByFirstLetter(this.value)"
            />
          </div>
        </div>`;
  rowData.innerHTML = "";
}
async function getByFirstLetter(fLetter) {
  closeSideBar();
  if (fLetter === "") return;

  let res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?f=${fLetter}`
  );
  res = await res.json();
  res.meals ? displayMeals(res.meals) : displayMeals([]);
}
// ///////////////////For Details
async function getMealDetails(mealId) {
  let res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`
  );

  let Mydata = await res.json();
  console.log(Mydata.meals);
  loadingDiv.classList.replace("d-flex", "d-none");
}
// /////////////////////////////For Caterogies

categoryLink.addEventListener("click", function () {
  closeSideBar();
  showCategoryPage();
});
async function showCategoryPage() {
  closeSideBar();
  await getCategories();
}
async function getCategories() {
  let res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/categories.php`
  );

  let Mydata = await res.json();
  categoriesArr = Mydata.categories;

  console.log(Mydata.categories);
  await displayCategories();
  loadingDiv.classList.replace("d-flex", "d-none");
}
async function displayCategories() {
  let myCategoryCartona = `<div class="row g-4" id="rowData">`;
  for (let i = 0; i < categoriesArr.length; i++) {
    myCategoryCartona += `
  
     <div class="col-md-3">
            <div class="inner">
              <div
                class="img-meal cursor-pointer position-relative rounded-3 overflow-hidden"onclick="getCategoryFilter('${
                  categoriesArr[i].strCategory
                }')"
              >
                <img src="${
                  categoriesArr[i].strCategoryThumb
                }" alt="meal-image" class="w-100" />
                <div
                  class="layer-meal bg-white text-black bg-opacity-75 position-absolute text-center px-2"
                >
                  <h3>${categoriesArr[i].strCategory}</h3>
                  <p>${categoriesArr[i].strCategoryDescription
                    .split(" ", 20)
                    .join(" ")}</p>
                </div>
              </div>
            </div>
          </div> 
          `;
  }

  myCategoryCartona += "</div>";
  container.innerHTML = myCategoryCartona;
}

async function getCategoryFilter(category) {
  let res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
  );
  let data = await res.json();
  console.log(data.meals);
  await displayMeals(data.meals);
  loadingDiv.classList.replace("d-flex", "d-none");
}
/////////////////////////For Area
