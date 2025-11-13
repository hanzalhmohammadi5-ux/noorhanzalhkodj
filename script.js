let customers = JSON.parse(localStorage.getItem("customers")) || [];

document.getElementById("customerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const passport = document.getElementById("passport").value.trim();
  const introducer = document.getElementById("introducer").value.trim();
  const passportTime = document.getElementById("passportTime").value.trim();
  const editIndex = document.getElementById("editIndex").value;

  if (editIndex === "") {
    customers.push({ name, phone, passport, introducer, passportTime });
  } else {
    customers[editIndex] = { name, phone, passport, introducer, passportTime };
    document.getElementById("editIndex").value = "";
  }

  this.reset();
  saveAndRender();
});

document.getElementById("search").addEventListener("input", function () {
  renderTable(this.value.trim().toLowerCase());
});

function renderTable(search = "") {
  const tbody = document.querySelector("#customerTable tbody");
  tbody.innerHTML = "";
  const filtered = customers.filter((c) =>
    Object.values(c).some((v) => v.toLowerCase().includes(search))
  );

  filtered.forEach((c, i) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${i + 1}</td>
      <td>${c.name}</td>
      <td>${c.phone}</td>
      <td>${c.passport}</td>
      <td>${c.introducer}</td>
      <td>${c.passportTime || "-"}</td>
      <td><button onclick="editCustomer(${customers.indexOf(c)})"><i class="ri-edit-2-fill"></i> Edit</button></td>
    `;
    tbody.appendChild(row);
  });

  document.getElementById("customerCount").textContent = customers.length;
}

function editCustomer(index) {
  const c = customers[index];
  document.getElementById("name").value = c.name;
  document.getElementById("phone").value = c.phone;
  document.getElementById("passport").value = c.passport;
  document.getElementById("introducer").value = c.introducer;
  document.getElementById("passportTime").value = c.passportTime || "";
  document.getElementById("editIndex").value = index;

  document.querySelector(".btn-save").innerHTML = '<i class="ri-edit-2-fill"></i> Update / تازه کول';
  document.querySelector(".btn-save").style.background = "#ffd700";
  document.querySelector(".btn-save").style.color = "#003b82";
}

function saveAndRender() {
  localStorage.setItem("customers", JSON.stringify(customers));
  renderTable();
  document.querySelector(".btn-save").innerHTML = '<i class="ri-save-3-fill"></i> Save / خوندي کول';
  document.querySelector(".btn-save").style.background = "#004aad";
  document.querySelector(".btn-save").style.color = "white";
}

// Initialize table
renderTable();
