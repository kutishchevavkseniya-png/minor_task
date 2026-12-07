function fillProfile(selector, person) {
    const section = document.querySelector(selector);
    const photo = section.querySelector(".profile-photo");
    photo.src = person.photo;
    photo.alt = person.name;

    section.querySelector(".profile-name").textContent = person.name;

    const email = section.querySelector(".profile-email");
    email.href = "mailto:" + person.email;
    email.textContent = person.email;
}

fetch("data/about.json")
    .then(response => response.json())
    .then(data => {
        fillProfile("#author", data.author);
        document.querySelector("#work-one").href = data.author.workOne;
        document.querySelector("#work-two").href = data.author.workTwo;

        document.querySelector("#program-name").textContent = data.program.name;
        document.querySelector("#program-description").textContent = data.program.description;
        document.querySelector("#program-link").href = data.program.url;

        fillProfile("#director", data.director);
        document.querySelector("#director .profile-link").href = data.director.url;

        fillProfile("#manager", data.manager);
        document.querySelector("#manager .profile-link").href = data.manager.url;
    })
    .catch(error => console.error("Не удалось загрузить данные об авторе:", error));
