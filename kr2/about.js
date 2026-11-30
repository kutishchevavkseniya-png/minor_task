function fillProfile(section, person) {
    const photo = section.querySelector(".profile-photo");
    photo.src = person.photo;
    photo.alt = person.name;
    section.querySelector(".profile-name").textContent = person.name;

    const email = section.querySelector(".profile-email");
    email.href = "mailto:" + person.email;
    email.textContent = person.email;
}

async function loadAbout() {
    const message = document.querySelector("#about-message");

    try {
        const response = await fetch("data/about.json");
        if (!response.ok) {
            throw new Error("Не удалось загрузить информацию об авторе");
        }

        const { author, program, director, manager } = await response.json();

        fillProfile(document.querySelector("#author"), author);
        document.querySelector("#work-one").href = author.workOne;
        document.querySelector("#work-two").href = author.workTwo;

        document.querySelector("#program-name").textContent = program.name;
        document.querySelector("#program-description").textContent = program.description;
        document.querySelector("#program-link").href = program.url;

        const directorCard = document.querySelector("#director");
        fillProfile(directorCard, director);
        directorCard.querySelector(".profile-link").href = director.url;

        const managerCard = document.querySelector("#manager");
        fillProfile(managerCard, manager);
        managerCard.querySelector(".profile-link").href = manager.url;

        document.querySelector("#about-content").hidden = false;
        if (window.location.hash) {
            document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
        }
    } catch {
        message.hidden = false;
        message.textContent = "Не удалось загрузить информацию. Обновите страницу.";
    }
}

loadAbout();
