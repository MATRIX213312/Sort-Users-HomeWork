let users = [];

function fetchUsers() {
  loader(true);

  fetch("https://dummyjson.com/users?limit=10")
    .then((response) => response.json())
    .then((data) => {
      users = data.users.map((u) => ({
        name: u.firstName + " " + u.lastName,
        age: u.age,
        picture: u.image,
      }));

      displayUsers();
    })
    .catch(() => {
      document.getElementById("userList").innerHTML = "Ошибка загрузки";
    })
    .finally(() => loader(false));
}

function displayUsers(filteredUsers = users) {
  const userList = document.getElementById("userList");
  userList.innerHTML = "";

  filteredUsers.forEach((user) => {
    userList.innerHTML += `
            <div class="userCard">
                <img src="${user.picture}" width="80">
                <div class='name-age-box'>
                <h3>${user.name}</h3>
                <p>Возраст: ${user.age}</p></div>
            </div>
        `;
  });
}

function sortUsers(type) {
  if (type === "name") {
    users.sort((a, b) => a.name.localeCompare(b.name));
  } else if (type === "age") {
    users.sort((a, b) => a.age - b.age);
  }

  displayUsers();
}

function loader(show) {
  const userList = document.getElementById("userList");
  if (show) {
    userList.innerHTML = "Загрузка...";
  }
}

document.getElementById("filterInput").addEventListener("input", function () {
  const value = this.value.toLowerCase();

  const filtered = users.filter((user) =>
    user.name.toLowerCase().includes(value),
  );

  displayUsers(filtered);
});
