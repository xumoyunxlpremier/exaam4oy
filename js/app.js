let cars = JSON.parse(localStorage.getItem("cars")) || [];
let editIndex = null;

const carsContainer = document.getElementById("carsContainer");
const carModal = document.getElementById("carModal");
const carForm = document.getElementById("carForm");
const modalTitle = document.getElementById("modalTitle");
const infoModal = document.getElementById("infoModal");
const infoContent = document.getElementById("infoContent");

function renderCars() {
  carsContainer.innerHTML = "";
  cars.forEach((car, index) => {
    carsContainer.innerHTML += `
      <div class="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition">
        <h3 class="text-xl font-bold text-gray-800 dark:text-gray-100">${car.name}</h3>
        <p class="text-gray-600 dark:text-gray-300">${car.desc}</p>
        <p class="text-gray-700 dark:text-gray-200"><b>Davlat:</b> ${car.country}</p>
        <p class="text-gray-700 dark:text-gray-200"><b>Turkum:</b> ${car.type}</p>
        <p class="text-gray-700 dark:text-gray-200"><b>Rang:</b> ${car.color}</p>
        <div class="flex justify-between mt-4">
          <button onclick="deleteCar(${index})" class="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"><svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.5 1C5.22386 1 5 1.22386 5 1.5C5 1.77614 5.22386 2 5.5 2H9.5C9.77614 2 10 1.77614 10 1.5C10 1.22386 9.77614 1 9.5 1H5.5ZM3 3.5C3 3.22386 3.22386 3 3.5 3H5H10H11.5C11.7761 3 12 3.22386 12 3.5C12 3.77614 11.7761 4 11.5 4H11V12C11 12.5523 10.5523 13 10 13H5C4.44772 13 4 12.5523 4 12V4L3.5 4C3.22386 4 3 3.77614 3 3.5ZM5 4H10V12H5V4Z" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"></path></svg></button>
          <button onclick="editCar(${index})" class="px-3 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600"><svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.8536 1.14645C11.6583 0.951184 11.3417 0.951184 11.1465 1.14645L3.71455 8.57836C3.62459 8.66832 3.55263 8.77461 3.50251 8.89155L2.04044 12.303C1.9599 12.491 2.00189 12.709 2.14646 12.8536C2.29103 12.9981 2.50905 13.0401 2.69697 12.9596L6.10847 11.4975C6.2254 11.4474 6.3317 11.3754 6.42166 11.2855L13.8536 3.85355C14.0488 3.65829 14.0488 3.34171 13.8536 3.14645L11.8536 1.14645ZM4.42166 9.28547L11.5 2.20711L12.7929 3.5L5.71455 10.5784L4.21924 11.2192L3.78081 10.7808L4.42166 9.28547Z" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"></path></svg></button>
          <button onclick="showInfo(${index})" class="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"><svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 2.5C3 2.22386 3.22386 2 3.5 2H9.08579C9.21839 2 9.34557 2.05268 9.43934 2.14645L11.8536 4.56066C11.9473 4.65443 12 4.78161 12 4.91421V12.5C12 12.7761 11.7761 13 11.5 13H3.5C3.22386 13 3 12.7761 3 12.5V2.5ZM3.5 1C2.67157 1 2 1.67157 2 2.5V12.5C2 13.3284 2.67157 14 3.5 14H11.5C12.3284 14 13 13.3284 13 12.5V4.91421C13 4.51639 12.842 4.13486 12.5607 3.85355L10.1464 1.43934C9.86514 1.15804 9.48361 1 9.08579 1H3.5ZM4.5 4C4.22386 4 4 4.22386 4 4.5C4 4.77614 4.22386 5 4.5 5H7.5C7.77614 5 8 4.77614 8 4.5C8 4.22386 7.77614 4 7.5 4H4.5ZM4.5 7C4.22386 7 4 7.22386 4 7.5C4 7.77614 4.22386 8 4.5 8H10.5C10.7761 8 11 7.77614 11 7.5C11 7.22386 10.7761 7 10.5 7H4.5ZM4.5 10C4.22386 10 4 10.2239 4 10.5C4 10.7761 4.22386 11 4.5 11H10.5C10.7761 11 11 10.7761 11 10.5C11 10.2239 10.7761 10 10.5 10H4.5Z" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"></path></svg></button>
        </div>
      </div>
    `;
  });
}

function openAddModal() {
  editIndex = null;
  modalTitle.textContent = "Add(uzur hamma inputlar majburiy:)";
  carForm.reset();
  carModal.classList.remove("hidden");
}

function closeModal() {
  carModal.classList.add("hidden");
}

function showInfo(index) {
  const car = cars[index];
  infoContent.innerHTML = `
    <b>Nomi:</b> ${car.name}<br>
    <b>Tavsif:</b> ${car.desc}<br>
    <b>Davlat:</b> ${car.country}<br>
    <b>Turkum:</b> ${car.type}<br>
    <b>Rang:</b> ${car.color}
  `;
  infoModal.classList.remove("hidden");
}

function closeInfoModal() {
  infoModal.classList.add("hidden");
}

function editCar(index) {
  editIndex = index;
  const car = cars[index];
  modalTitle.textContent = "Update car";
  document.getElementById("name").value = car.name;
  document.getElementById("desc").value = car.desc;
  document.getElementById("country").value = car.country;
  document.getElementById("type").value = car.type;
  document.getElementById("color").value = car.color;
  carModal.classList.remove("hidden");
}

carForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const newCar = {
    name: document.getElementById("name").value,
    desc: document.getElementById("desc").value,
    country: document.getElementById("country").value,
    type: document.getElementById("type").value,
    color: document.getElementById("color").value,
  };
  if (editIndex !== null) {
    cars[editIndex] = newCar;
  } else {
    cars.push(newCar);
  }
  localStorage.setItem("cars", JSON.stringify(cars));
  renderCars();
  closeModal();
});

function deleteCar(index) {
  if (confirm("Rostan ham o‘chirmoqchimisiz?")) {
    cars.splice(index, 1);
    localStorage.setItem("cars", JSON.stringify(cars));
    renderCars();
  }
}

//  Dark mode 
function toggleDarkMode() {
  document.documentElement.classList.toggle("dark");
  if (document.documentElement.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
}

if (localStorage.getItem("theme") === "dark") {
  document.documentElement.classList.add("dark");
} else {
  document.documentElement.classList.remove("dark");
}

renderCars();
