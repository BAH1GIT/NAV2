 const burgerMenuButton= document.querySelector(".burger-menu-button")
    const burgerMenuIcon=document.querySelector(".fa-solid fa-bars")
    const burgerMenu= document.querySelector(".burger")


    burgerMenuButton.onclick=function(){
        burgerMenu.classList.toggle("open")
        const isOpen = burgerMenu.classList.contains('open') ? 'fa-soid fa-xmark':'fa-solid fa-bars'
        burgerMenuIcon.classList= isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'
    }