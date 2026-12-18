
export async function initializeServices() {
    const serviceContainer = document.querySelector("#serviceContainer");
    const packageContainer = document.querySelector("#packageContainer");

    try {
        const response = await fetch("./data/services.json");

        if (!response.ok) {
            throw new Error("Unable to load services data.");
        }

        const data = await response.json();

        // DISPLAY SERVICES
        data.services.forEach(service => {
            const card = document.createElement("article");
            card.classList.add("service-card");

            card.innerHTML = `
                <img src="${service.image}" alt="${service.name}">

                <div class="service-card-content">
                    <h3>${service.name}</h3>

                    <p>${service.description}</p>

                    <ul>
                        ${service.includes.map(item => `<li>${item}</li>`).join("")}
                    </ul>

                    <div class="service-price">
                        From GH₵ ${service.startingPrice.toLocaleString("en-GH")}
                    </div>

                    <a href="login.html?service=${service.id}">
                        Book Now
                    </a>
                </div>
            `;

            serviceContainer.appendChild(card);
            console.log(service.image);
        });

        // DISPLAY PACKAGES
        data.packages.forEach(packageItem => {
            const card = document.createElement("article");
            card.classList.add("package-card");

            card.innerHTML = `
                <img src="${packageItem.image}" alt="${packageItem.name}">

                <h3>${packageItem.name}</h3>

                <p>${packageItem.description}</p>

                <ul>
                    ${packageItem.includes.map(item => `<li>${item}</li>`).join("")}
                </ul>

                <div class="package-price">
                    GH₵ ${packageItem.price.toLocaleString("en-GH")}
                </div>

                <a href="login.html?package=${packageItem.id}">
                    Book Now
                </a>
            `;

            packageContainer.appendChild(card);
        });

    } catch (error) {
        console.error("Error loading services:", error);

        serviceContainer.textContent = "Unable to load services at this time.";
        packageContainer.textContent = "Unable to load packages at this time.";
    }
}
