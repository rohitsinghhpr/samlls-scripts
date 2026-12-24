
// root tag to renders images
const container = document.getElementById("root");

async function renderImages(jsonPath, element, originalSize, newSize) {
    try {
        const response = await fetch(jsonPath);
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        const arr = await response.json();
        arr.forEach(url => {
            const img = document.createElement("img");
            img.src = url.replace(`/${originalSize}/`, `/${newSize}/`);
            img.alt = "Image";
            img.loading = "lazy";
            element.appendChild(img);
        });
    } catch (error) {
        console.error("Error loading images:", error);
    }
}

// renderImages("./data/Icon Pack Summer Lineal color.json", container,"128","256");
// renderImages("./data/Flower Pack.json", container,"128","512");
// renderImages("./data/Birthday koala stickers pack.json", container);
// renderImages("./data/Social Media Logos.json", container);
// renderImages("./data/Mandalas.json", container);

renderImages("./data/Icon Pack Summer Lineal color.json", container,"128","16");
renderImages("./data/Icon Pack Summer Lineal color.json", container,"128","24");
renderImages("./data/Icon Pack Summer Lineal color.json", container,"128","32");
renderImages("./data/Icon Pack Summer Lineal color.json", container,"128","64");
renderImages("./data/Icon Pack Summer Lineal color.json", container,"128","128");
renderImages("./data/Icon Pack Summer Lineal color.json", container,"128","256");
renderImages("./data/Icon Pack Summer Lineal color.json", container,"128","512");