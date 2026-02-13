
// trending value is all here 
function createCard(Title, Details, Image_Link) {
    let inner_html = `<div class="card">
                        <div class="card_img"><img src="${Image_Link}" alt="${Title}"></div>
                        <div class="card_title">${Title}</div>
                        <div class="card_names">${Details}</div>
                        <div class="play_button flex-jc-ai_cc"><img src="icons/play.svg" alt=""></div>
                    </div>`
    let trending = document.querySelector(".trending")

    trending.innerHTML = trending.innerHTML + inner_html;
}
function createCardas(Title, Details, Image_Link) {
    let inner_html = `<div class="card">
                        <div class="card_img"><img src="${Image_Link}" alt="${Title}"></div>
                        <div class="card_title">${Title}</div>
                        <div class="card_names">${Details}</div>
                        <div class="play_button flex-jc-ai_cc"><img src="icons/play.svg" alt=""></div>
                    </div>`
    let trending = document.querySelector(".popular_a_s")

    trending.innerHTML = trending.innerHTML + inner_html;
}


createCard("Rakib", "there is no excutiondfaks dkfljasdf isdfks;df ;sadklfhsa df;lksjdf sdfkhsad fslkdf s;ldkfh", "Images/card_images/card_image3.jpg",)


let card_songTitles = ["Blinding Lights", "Shape of You", "Perfect Storm", "Bad Guy", "Cold Heart", "Lonely Nights", "Stay Strong", "Rolling Stone", "Silent Whisper", "Golden Hour"];

let card_Details = ["Blinding Lights - The Weeknd", "Shape of You - Ed Sheeran", "Perfect Storm - Brad Paisley", "Bad Guy - Billie Eilish", "Cold Heart - Elton John & Dua Lipa", "Lonely Nights - Bryan Adams", "Stay Strong - Demi Lovato", "Rolling Stone - The Weeknd", "Silent Whisper - George Michael", "Golden Hour - JVKE"];

let card_Img_link = ["Images/card_images/card_image1.jpg", "Images/card_images/card_image2.jpg", "Images/card_images/card_image3.jpg", "Images/card_images/card_image4.jpg", "Images/card_images/card_image5.jpg", "Images/card_images/card_image6.jpg", "Images/card_images/card_image7.jpg", "Images/card_images/card_image8.jpg", "Images/card_images/card_image9.jpg", "Images/card_images/card_image10.jpg",]


// popular artists is all here 


function createArtists_card(Title, Image_Link) {
    let inner_html = `<div class="card">
                        <div class="card_img artists_img"><img src="${Image_Link}" alt="${Title}"></div>
                        <div class="card_title">${Title}</div>
                        <div class="card_names">Artist</div>
                        <div class="play_button flex-jc-ai_cc"><img src="icons/play.svg" alt=""></div>
                    </div>`
    let Artist = document.querySelector(".artists_card")

    Artist.innerHTML = Artist.innerHTML + inner_html;
}
let artists_Img = ["Images/artists_images/artists_image1.jpg", "Images/artists_images/artists_image2.jpg", "Images/artists_images/artists_image3.jpg", "Images/artists_images/artists_image4.jpg", "Images/artists_images/artists_image5.jpg", "Images/artists_images/artists_image6.jpg", "Images/artists_images/artists_image7.jpg", "Images/artists_images/artists_image8.jpg", "Images/artists_images/artists_image9.jpg", "Images/artists_images/artists_image10.jpg"]
let artists_Name = ["Arijit Singh", "Shreya Ghoshal", "Jubin Nautiyal", "Badshah", "Armaan Malik", "KK", "Sonu Nigam", "Asees Kaur", "Yo Yo Honey Singh"];

let popularAlbums = ["Un Verano Sin Ti", "DeBÍ TiRAR MáS FOToS", "Starboy", "Divide", "SOUR", "After Hours", "Hollywood's Bleeding", "Future Nostalgia", "Dua Lipa", "SOS", "The Tortured Poets Department", "Midnights", "1989 (Taylor\’s Version)", "Certified Lover Boy", "MUSIC", "Scorpion", "Utopia", "Tropicoqueta", "Cuarto azul", "Something Beautiful"];


// popularradio
function createCardpr(Details, Image_Link, class_name) {
    let inner_html = `<div class="card">
                        <div class="card_img"><img src="${Image_Link}" alt="radio"></div>
                        <div class="card_names">${Details}</div>
                        <div class="play_button flex-jc-ai_cc"><img src="icons/play.svg" alt=""></div>
                    </div>`
    let trending = document.querySelector(class_name)

    trending.innerHTML = trending.innerHTML + inner_html;
}

let popular_radio_img = ["Images/popular_img/popular_radio1.jpg", "Images/popular_img/popular_radio2.jpg", "Images/popular_img/popular_radio3.png", "Images/popular_img/popular_radio4.jpg", "Images/popular_img/popular_radio5.jpg", "Images/popular_img/popular_radio6.jpg", "Images/popular_img/popular_radio7.jpg", "Images/popular_img/popular_radio8.jpg",]




// trending
let index_t = 0

for (let ind = 0; ind < 50; ind++) {
    createCard(card_songTitles[index_t], card_Details[index_t], card_Img_link[index_t], ".trending")
    index_t++;
    if (index_t == 10) {
        index_t = 0;
    }
}
index_t = 0;
// popularArtist
for (let ind = 0; ind < 40; ind++) {

    createArtists_card(artists_Name[index_t], artists_Img[index_t])
    index_t++;
    if (index_t == 10) {
        index_t = 0;
    }
}
index_t = 0;
// popularAlbums
for (let ind = 0; ind < 20; ind++) {

    createCardas(popularAlbums[index_t], card_Details[index_t], card_Img_link[index_t])
    index_t++;
    if (index_t == 10) {
        index_t = 0;
    }
}
index_t = 0;
// popular_radio

for (let ind = 0; ind < 15; ind++) {

    createCardpr(card_Details[index_t], popular_radio_img[index_t], ".popular_radio")
    index_t++;
    if (index_t == 8) {
        index_t = 0;
    }
}
index_t = 4;
// featuted charts
for (let ind = 0; ind < 20; ind++) {

    createCardpr(card_Details[index_t], popular_radio_img[index_t], ".featured_charts")
    index_t++;
    if (index_t == 8) {
        index_t = 0;
    }
}

index_t = 4
// today in music 
for (let ind = 0; ind < 7; ind++) {

    createCardpr(card_Details[index_t], card_Img_link[index_t], ".today_music")
    index_t++;
    if (index_t == 8) {
        index_t = 0;
    }
}


// cards work end



// buttons event listenter


let left_cont = document.querySelector(".left-cont")
let left_cont_btn = document.querySelector(".left_cont_btn")
left_cont_btn.addEventListener("click", () => {
    if (left_cont.style.left == "0%") {
        left_cont.style.left = "-140%"
        left_cont_btn.style.transform = "rotate(0deg)"
        uni_btn.style.display = "none"
    } else {
        left_cont_btn.style.transform = "rotate(180deg)"
        left_cont.style.left = "0%"
        uni_btn.style.display = "block"
    }

})
let nav_r = document.querySelector(".nav_r")
let hamb_bar = document.querySelector(".hamb_ber")
hamb_bar.addEventListener("click", () => {
    if (nav_r.style.top > "0%") {
        nav_r.style.top = "-210%"
        hamb_bar.style.transform = "rotate(0deg)"
        uni_btn.style.display = "none"
    } else {
        nav_r.style.top = "90%"
        hamb_bar.style.transform = "rotate(90deg)"
        uni_btn.style.display = "block"
    }
})



let inp = document.querySelector(".inp")
let search_btn = document.querySelector(".search_btn")
search_btn.addEventListener("click", () => {
    if (inp.style.top > "0%") {
        inp.style.top = "-210%"
        uni_btn.style.display = "none"
    } else {
        inp.style.top = "180%"
        uni_btn.style.display = "block"
        search_input.focus()
    }

})

uni_btn.addEventListener("click", () => {
    left_cont.style.left = "-140%"
    left_cont_btn.style.transform = "rotate(0deg)"
    nav_r.style.top = "-210%"
    hamb_bar.style.transform = "rotate(0deg)"
    inp.style.top = "-210%"
    uni_btn.style.display = "none"
})



// scroll button 
const cl_cards = document.querySelectorAll('.cards');
cl_cards.forEach((cards) => {
    cards.addEventListener('scroll', () => {
        if (cards.scrollWidth <= (cards.scrollLeft + cards.clientWidth)) { cards.previousElementSibling.previousElementSibling.style.display = "none" } else { cards.previousElementSibling.previousElementSibling.style.display = "flex" }
        if (cards.scrollLeft > 0) { cards.previousElementSibling.style.display = "flex" } else { cards.previousElementSibling.style.display = "none" }
    })
});



let left_scrl_btn = document.querySelectorAll(".left_scrl")
let right_scrl_btn = document.querySelectorAll(".right_scrl")
right_scrl_btn.forEach((btn) => {
    btn.addEventListener("click", () => {
        let scl = btn.nextElementSibling.nextElementSibling.scrollLeft + ((btn.nextElementSibling.nextElementSibling.clientWidth * 85) / 100); 
        if (scl >= (btn.nextElementSibling.nextElementSibling.scrollWidth - btn.nextElementSibling.nextElementSibling.clientWidth)) {
            console.log("none");
            btn.style.display = "none"
        } else (btn.style.display = "flex")
        btn.nextElementSibling.style.display = "flex"
        btn.nextElementSibling.nextElementSibling.scrollTo({ left: scl, behavior: 'smooth' });
    })
})
left_scrl_btn.forEach((btn) => {
    btn.addEventListener("click", () => {
        let scl = btn.nextElementSibling.scrollLeft - ((btn.nextElementSibling.clientWidth  * 85) / 100);
        btn.nextElementSibling.scrollTo({ left: scl, behavior: 'smooth' });
        btn.previousElementSibling.style.display = "flex"
        if (scl <= 0) {
            btn.style.display = "none"
        } else (btn.style.display = "flex")
    })
})
