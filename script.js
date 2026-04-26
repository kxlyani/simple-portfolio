function filterProjects(category){
    const cards = document.querySelectorAll(".card");

    cards.forEach((card) => {
        if(category === card.dataset.category || category === "all"){
            card.style.display = "block"
        } else {
            card.style.display = "none"
        }
    })
}