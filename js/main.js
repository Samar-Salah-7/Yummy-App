const aside = document.getElementById("aside");
const linksNavUl = document.getElementById("linksNavUl");
const closeSideIcon = document.getElementById("closeSideIcon");
const openSideIcon = document.getElementById("openSideIcon");
const container = document.getElementById("container");
const rowData = document.getElementById("rowData");
const loadingDiv = document.getElementById("loading");
const searchLink = document.getElementById("searchLink");
const categoryLink = document.getElementById("categoryLink");
const areaLink = document.getElementById("areaLink");
const ingredientLink = document.getElementById("ingredientLink");
const contactLink = document.getElementById("contactLink");
const searchRowInputs = document.getElementById("searchRowInputs");
const serchByNameInput = document.getElementById("serchByNameInput");
const serchByFirstLetterInput = document.getElementById(
  "serchByFirstLetterInput"
);
const searchSec = document.getElementById("searchSec");

let categoriesArr = [];
let areasArr = [];
let ingArr = [];
let descArr = [];
// For Side Bar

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
                  class="layer-meal bg-white text-black bg-opacity-75 position-absolute d-flex align-items-center px-3"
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
    <div class="row py-4">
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
  container.innerHTML = "";
}
async function getByFirstLetter(fLetter) {
  loadingDiv.classList.replace("d-none", "d-flex");
  closeSideBar();
  if (fLetter === "") {
    loadingDiv.classList.replace("d-flex", "d-none");
    return;
  }

  let res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?f=${fLetter}`
  );
  res = await res.json();
  res.meals ? displayMeals(res.meals) : displayMeals([]);
  loadingDiv.classList.replace("d-flex", "d-none");
}
// ///////////////////For Details
async function getMealDetails(mealId) {
  loadingDiv.classList.replace("d-none", "d-flex");
  searchRowInputs.classList.replace("d-block", "d-none");
  let res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`
  );
  console.log(mealId);
  let Mydata = await res.json();
  descArr = Mydata.meals;
  console.log(Mydata.meals);
  await displayDetails();
  loadingDiv.classList.replace("d-flex", "d-none");
}

function getIngredients(meal) {
  let ingredients = "";

  for (let i = 1; i <= 20; i++) {
    let ingredient = meal[`strIngredient${i}`];
    let measure = meal[`strMeasure${i}`];

    if (ingredient && ingredient.trim() !== "") {
      ingredients += `
        <li class="alert alert-info m-2 p-1">
          ${measure ? measure : ""} ${ingredient}
        </li>`;
    }
  }

  return ingredients;
}
function getTags(meal) {
  if (!meal.strTags) return "";

  let tagsArr = meal.strTags.split(",");

  let tags = "";
  for (let i = 0; i < tagsArr.length; i++) {
    tags += `<li class="alert alert-danger m-2 p-1">
          ${tagsArr[i]}
        </li>`;
  }

  return tags;
}

async function displayDetails() {
  console.log("diiiiiiiiiiii");
  let descCartona = `<div class="col-md-4 text-white">
          <div class="inner">
            <div class="img">
              <img src="${descArr[0].strMealThumb}" alt="" class="w-100" />
            </div>
            <h2>${descArr[0].strMeal}</h2>
          </div>
        </div>
        <div class="col-md-8 text-white">
          <div class="inner">
            <h2>Instructions</h2>
            <p>${descArr[0].strInstructions}</p>
            <h3>
              <span class="fw-bold">Area:</span> ${descArr[0].strArea}
            </h3>
            <h3>
              <span class="fw-bold">Category:</span> ${descArr[0].strCategory}
            </h3>
            <h3>Recipes:</h3>
            <ul class="list-unstyled d-flex flex-wrap">
               ${getIngredients(descArr[0])}
            </ul>
            <h3>Tags:</h3>
             <ul class="list-unstyled d-flex flex-wrap">
               ${getTags(descArr[0])}
            </ul>
            <div class="d-flex flex-wrap">
              <a href="${
                descArr[0].strSource
              }" class="btn btn-success text-white mx-1 mb-3">Source</a>
              <a href="${
                descArr[0].strYoutube
              }" class="btn btn-danger text-white mx-1 mb-3">Youtube</a>
            </div>
          </div>
        </div>`;

  document.getElementById("rowData").innerHTML = descCartona;
  console.log(rowData.innerHTML);
}
// /////////////////////////////For Caterogies

categoryLink.addEventListener("click", function () {
  closeSideBar();
  searchRowInputs.classList.replace("d-block", "d-none");

  showCategoryPage();
});
async function showCategoryPage() {
  closeSideBar();
  await getCategories();
}
async function getCategories() {
  loadingDiv.classList.replace("d-none", "d-flex");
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
  loadingDiv.classList.replace("d-none", "d-flex");
  let res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
  );
  let data = await res.json();
  console.log(data.meals);
  await displayMeals(data.meals);
  loadingDiv.classList.replace("d-flex", "d-none");
}
/////////////////////////For Area/////////////////////////////////////////////////////////
areaLink.addEventListener("click", function () {
  searchRowInputs.classList.replace("d-block", "d-none");

  closeSideBar();
  showAreaPage();
});
async function showAreaPage() {
  closeSideBar();
  await getAreas();
}
async function getAreas() {
  loadingDiv.classList.replace("d-none", "d-flex");
  let res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/list.php?a=list`
  );

  let Mydata = await res.json();
  areasArr = Mydata.meals;

  console.log(areasArr);
  await displayAreas();
  loadingDiv.classList.replace("d-flex", "d-none");
}
async function displayAreas() {
  let myAreaCartona = `<div class="row g-4" id="rowData">`;
  for (let i = 0; i < areasArr.length; i++) {
    myAreaCartona += `
  
     <div class="col-md-3">
            <div class="inner">
              <div class="text-center cursor-pointer" onclick="getAreaFilter('${areasArr[i].strArea}')">
              <i class="fa-solid fa-house-laptop"></i>
              <h3>${areasArr[i].strArea}</h3>
              </div>
            </div>
          </div> 
          `;
  }

  myAreaCartona += "</div>";
  container.innerHTML = myAreaCartona;
}

async function getAreaFilter(area) {
  loadingDiv.classList.replace("d-none", "d-flex");
  let res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
  );
  let data = await res.json();
  console.log(data);
  await displayMeals(data.meals);
  loadingDiv.classList.replace("d-flex", "d-none");
}

////////////////////For ingredients

ingredientLink.addEventListener("click", function () {
  searchRowInputs.classList.replace("d-block", "d-none");

  closeSideBar();
  showIngPage();
});
async function showIngPage() {
  closeSideBar();
  await getIng();
}
async function getIng() {
  loadingDiv.classList.replace("d-none", "d-flex");
  let res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/list.php?i=list`
  );

  let Mydata = await res.json();
  ingArr = Mydata.meals;

  console.log(ingArr);
  await displayIngs();
  loadingDiv.classList.replace("d-flex", "d-none");
}
async function displayIngs() {
  let myIngCartona = `<div class="row g-4" id="rowData">`;
  for (let i = 0; i < 20; i++) {
    myIngCartona += `
  
     <div class="col-md-3">
            <div class="inner">
              <div class="text-center cursor-pointer" onclick="getIngFilter('${
                ingArr[i].strIngredient
              }')">
              <i class="fa-solid fa-drumstick-bite"></i>
              <h3>${ingArr[i].strIngredient}</h3>
              <p>${ingArr[i].strDescription.split(" ", 20).join(" ")}</p>
              </div>
            </div>
          </div> 
          `;
  }

  myIngCartona += "</div>";
  container.innerHTML = myIngCartona;
}

async function getIngFilter(ing) {
  loadingDiv.classList.replace("d-none", "d-flex");
  let res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ing}`
  );
  let data = await res.json();
  console.log(data);
  await displayMeals(data.meals);
  loadingDiv.classList.replace("d-flex", "d-none");
}
// //////////////////////////////////////////Contact

contactLink.addEventListener("click", function () {
  searchRowInputs.classList.replace("d-block", "d-none");

  closeSideBar();
  showContactPage();
});
function showContactPage() {
  closeSideBar();
  getContactForm();
}
function getContactForm() {
  let contactFormCartona = ` 
  <div class="row g-4">
            <div class="col-md-6">
              <input
                id="nameInput"
                oninput="inputsValidation(inputsRegex.nameRegex,this)"
                type="text"
                class="form-control"
                placeholder="Enter Your Name"
              />
              <div id="feedbackName" class="invalid-feedback">
                <span>Special characters and numbers not allowed</span>
              </div>
            </div>
            <div class="col-md-6">
              <input
                id="emailInput"
                oninput="inputsValidation(inputsRegex.mailRegex,this)"
                type="email"
                class="form-control"
                placeholder="Enter Your Email"
              />
              <div id="feedbackEmail" class="invalid-feedback">
                <span> Email not valid exemple@yyy.zzz </span>
              </div>
            </div>
            <div class="col-md-6">
              <input
                id="phoneInput"
                oninput="inputsValidation(inputsRegex.phoneRegex,this)"
                type="text"
                class="form-control"
                placeholder="Enter Your Phone"
              />
              <div id="feedbackPhone"  class="invalid-feedback"">
                Enter valid Phone Number
              </div>
            </div>
            <div class="col-md-6">
              <input
                id="ageInput"
                oninput="inputsValidation(inputsRegex.ageRegex,this)"
                type="number"
                class="form-control"
                placeholder="Enter Your Age"
                min="10"
                max="80"
              />
              <div id="feedbackAge" class="invalid-feedback">
                Enter valid age
              </div>
            </div>
            <div class="col-md-6">
              <input
                id="passwordInput"
                oninput="inputsValidation(inputsRegex.passRegex,this)"
                type="password"
                class="form-control"
                placeholder="Enter Your Password"
              />
              <div
                id="feedbackPass"
                 class="invalid-feedback"
              >
                Enter valid password minimum 8 characters, at least one
                letter and one number
              </div>
            </div>
            <div class="col-md-6">
              <input
                id="repasswordInput"
                oninput="inputsValidation(inputsRegex.passRegex,this)"
                type="password"
                class="form-control"
                placeholder="repassword"
              />
              <div
                id="feedbackRePass"
                class="invalid-feedback"
              >
                Must Match Your Password
              </div>
            </div>
          </div>
          <button
            id="submitBtn"
            disabled
            class="btn btn-outline-danger px-2 mt-3 "
          >
            Submit
          </button>`;
  container.classList.add("w-75", "text-center");
  container.innerHTML = contactFormCartona;
}

let inputsRegex = {
  nameRegex: /^[A-Z][a-z]{3,15}$/,
  mailRegex: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
  phoneRegex: /^(02|\+2)?01[0-25][0-9]{8}$/,
  ageRegex: /^(?:[1][0-9]|[2-7][0-9]|80)$/,
  passRegex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{4,}$/,
};

function inputsValidation(regex, inputElem) {
  const nameInput = document.getElementById("nameInput");
  const emailInput = document.getElementById("emailInput");
  const phoneInput = document.getElementById("phoneInput");
  const ageInput = document.getElementById("ageInput");
  const passwordInput = document.getElementById("passwordInput");
  const repasswordInput = document.getElementById("repasswordInput");
  const submitBtn = document.getElementById("submitBtn");

  const validations = [
    { input: nameInput, regex: inputsRegex.nameRegex },
    { input: emailInput, regex: inputsRegex.mailRegex },
    { input: phoneInput, regex: inputsRegex.phoneRegex },
    { input: ageInput, regex: inputsRegex.ageRegex },
    { input: passwordInput, regex: inputsRegex.passRegex },
  ];
  let allValid = true;

  for (let v of validations) {
    if (v.input.value !== "") {
      if (v.regex.test(v.input.value)) {
        v.input.classList.add("is-valid");
        v.input.classList.remove("is-invalid");
        v.input.nextElementSibling.classList.add("d-none");
      } else {
        v.input.classList.remove("is-valid");
        v.input.classList.add("is-invalid");
        v.input.nextElementSibling.classList.remove("d-none");
        allValid = false;
      }
    } else {
      v.input.classList.remove("is-valid", "is-invalid");
      v.input.nextElementSibling.classList.add("d-none");
      allValid = false;
    }
  }

  if (repasswordInput.value !== "") {
    if (
      repasswordInput.value === passwordInput.value &&
      passwordInput.value !== ""
    ) {
      repasswordInput.classList.add("is-valid");
      repasswordInput.classList.remove("is-invalid");
      repasswordInput.nextElementSibling.classList.add("d-none");
    } else {
      repasswordInput.classList.remove("is-valid");
      repasswordInput.classList.add("is-invalid");
      repasswordInput.nextElementSibling.classList.remove("d-none");
      allValid = false;
    }
  } else {
    repasswordInput.classList.remove("is-valid", "is-invalid");
    repasswordInput.nextElementSibling.classList.add("d-none");
    allValid = false;
  }
  submitBtn.disabled = !allValid;
}
