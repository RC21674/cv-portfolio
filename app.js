// new: fetch CV data from JSON file
fetch("data.json")
    .then(response => response.json())
    .then(data => {

        // Home page
        if (document.getElementById("name")) {
            document.getElementById("name").textContent = data.name;
            typeWriter(data.title, "typing");
            document.getElementById("about").textContent = data.about;
        }

        // CV page
        if (document.getElementById("cv-name")) {

            document.getElementById("cv-name").textContent = data.name;
            document.getElementById("email").textContent = data.contact.email;
            document.getElementById("location").textContent = data.contact.location;

            const skillsList = document.getElementById("skills-list");

            data.skills.forEach(skill => {
                const li = document.createElement("li");
                li.textContent = skill;
                skillsList.appendChild(li);
            });
            // new: creating list items dynamically

            const educationList = document.getElementById("education-list");

            data.education.forEach(item => {
                const li = document.createElement("li");
                li.textContent = `${item.school} - ${item.degree} (${item.year})`;
                educationList.appendChild(li);
            });
            // new: displaying education from JSON
        }

    })
    .catch(error => console.log(error));

function showMessage() {
    document.getElementById("message").innerHTML =
    "Thank you for visiting my portfolio!";
    
}

function changeColor() {
    document.body.style.backgroundColor = "lightblue";
    
}

function showTime() {
    document.getElementById("time").innerHTML =
    new Date();
    
}

// new: typing animation effect for hero text
function typeWriter(text, elementId, speed = 80) {

    const element = document.getElementById(elementId);

    if (!element) return;

    element.textContent = "";

    let i = 0;

    function typing() {

        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }

    }

    typing();

}

const sections = document.querySelectorAll("section");

// new: scroll-triggered animation using IntersectionObserver
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.1
});

sections.forEach(section => {
    section.classList.add("hidden");
    observer.observe(section);
});