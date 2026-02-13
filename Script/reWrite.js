
let songs_name = [];
let songs_link = [];
let list_folder = [];
let link_ind = 0;


// time format 
function formatToMinutesSeconds(seconds) {
    let mins = Math.floor(seconds / 60);
    let secs = seconds % 60;

    // Add leading zeros if needed
    mins = mins < 10 ? "0" + mins : mins;
    secs = secs < 10 ? "0" + secs : secs;

    return `${mins}:${secs}`;
}

// get folder as list in playlist 

async function getFolder_list() {
    let a = await fetch(`http://192.168.0.200:3000/Video_songs/`)
    let reference = await a.text()
    let div = document.createElement("div")
    div.innerHTML = reference;
    let list_ff = div.querySelectorAll("a").forEach((elem) => {
        if (elem.href.includes("Video_songs")) {
            list_folder.push(elem.innerHTML.slice(0, -1))
        }
    })
    let sec_playlist = document.querySelector(".playlist_card")
    sec_playlist.innerHTML = "";
    for (let i = 0; i < list_folder.length; i++) {
        const element = list_folder[i];

        let a = await fetch(`/Video_songs/${element}/info.json`)
        let response = await a.json();
        sec_playlist.innerHTML = sec_playlist.innerHTML + `<div class="card card_playlists" data-folder_elem="${element}">
                            <div class="card_img" ><img src="/Video_songs/${element}/cover.jpg" alt="none"></div>
                            <div class="card_title">${response.title}</div>
                            <div class="card_names folder_name_inp">${response.description}</div>
                            <div class="play_button flex-jc-ai_cc"><img src="icons/play.svg" alt=""></div>
                        </div>`

    }
}




// get song name and link function
async function getFolder(folder_name) {
    let a = await fetch(`http://192.168.0.200:3000/Video_songs/${folder_name}/`)
    let reference = await a.text()
    let div = document.createElement("div")
    div.innerHTML = reference;
    songs_link = []
    songs_name = []
    let a_tag = div.querySelectorAll("a").forEach((elem) => {
        if (elem.href.endsWith(".mp4") || elem.href.endsWith(".mp3")) {
            songs_link.push(elem.href)
            songs_name.push(elem.href.split(folder_name + "/")[1])
        }
        let list_ul = document.querySelector(".song_ul")
        list_ul.innerHTML = `<h4>${folder_name}</h4>`
        for (let i = 0; i < songs_name.length; i++) {
            const elem = decodeURI(songs_name[i]);
            list_ul.innerHTML = list_ul.innerHTML + `<li data-index="${i}"  class="song_ul_li">
                            <img src="icons/music.svg" alt="">
                            <div class="info">
                                <div class="song_title">${elem}</div>
                                <div class="song_artist">Unknown</div>
                            </div>
                            <div class="play_now">Play now <img src="icons/play.svg" alt=""></div>
                        </li>`
        }
    })

    // event listener to playlists items;
    document.querySelectorAll(".song_ul_li").forEach((e) => {
        e.addEventListener("click", () => {
            link_ind = e.dataset.index;
            document.querySelector(".circle").style.left = 0;
            playsong(link_ind)
            currentSong.play()
            play.src = "icons/pause.svg"
            e.parentElement.querySelectorAll(".song_ul_li").forEach((li) => {
                li.firstElementChild.src = "icons/music.svg"
                li.style.backgroundImage = "linear-gradient(18deg, #403939d4, #818148b1, #2f031fce)"
            });
            e.firstElementChild.src = "icons/video_play.svg"
            e.style.backgroundImage = "linear-gradient(23deg, #000000, #4a54aeb1, #010101b2)"
        })
    })
    document.getElementsByClassName("song_ul_li")[0].firstElementChild.src = "icons/video_play.svg"
    document.getElementsByClassName("song_ul_li")[0].style.backgroundImage = "linear-gradient(23deg, #000000, #4a54aeb1, #010101b2)"
}

let currentSong = new Audio()
function playsong(track = 0) {
    currentSong.src = songs_link[track];
    document.querySelector(".song_title_bar").innerHTML = decodeURI(songs_name[track])
    document.querySelector(".song_duration").innerHTML = `00:00 / 00:00`
}





async function main() {
    // add folder here 
    // add new Playlist_Loaded 

    let b = await getFolder_list();
    let a = await getFolder(list_folder[0])

    // add event listener to play list 

    document.querySelectorAll(".card_playlists").forEach((item) => {
        item.addEventListener("click", async () => {
            let f_name = item.dataset.folder_elem;
            let a = await getFolder(f_name)
            playsong(link_ind)
            play.src = "icons/playsong.svg"
            document.querySelector(".circle").style.left = 0;
        })
    })

    // play, pause, next , prev buttons
    play.addEventListener("click", () => {
        if (currentSong.paused) {
            currentSong.play()
            play.src = "icons/pause.svg"
        } else {
            currentSong.pause()
            play.src = "icons/playsong.svg"
        }
    })

    next.addEventListener("click", () => {
        if (link_ind < (songs_link.length - 1)) {
            link_ind++;
            playsong(link_ind)
            currentSong.play()
            document.querySelector(".circle").style.left = 0;
            play.src = "icons/pause.svg"
            document.querySelectorAll(".song_ul_li").forEach((li) => {
                li.firstElementChild.src = "icons/music.svg"
                li.style.backgroundImage = "linear-gradient(18deg, #403939d4, #818148b1, #2f031fce)"
            })
            document.getElementsByClassName("song_ul_li")[link_ind].firstElementChild.src = "icons/video_play.svg";
            document.getElementsByClassName("song_ul_li")[link_ind].style.backgroundImage = "linear-gradient(23deg, #000000, #3744b6, #010101b2)"
        }
    })
    prev.addEventListener("click", () => {
        if (link_ind > 0) {
            link_ind--;
            document.querySelectorAll(".song_ul_li").forEach((li) => {
                li.firstElementChild.src = "icons/music.svg"
                li.style.backgroundImage = "linear-gradient(18deg, #403939d4, #818148b1, #2f031fce)"
            })
            document.getElementsByClassName("song_ul_li")[link_ind].firstElementChild.src = "icons/video_play.svg"
            document.getElementsByClassName("song_ul_li")[link_ind].style.backgroundImage = "linear-gradient(23deg, #000000, #4a54aeb1, #010101b2)"
        }
        play.src = "icons/pause.svg"
        playsong(link_ind)
        currentSong.play()
        document.querySelector(".circle").style.left = 0;
    })


    // listen for timeupdate // add event listener to seeker bar 
    volume_b.addEventListener("change", (e) => {
        currentSong.volume = parseInt(e.target.value) / 100;
    })

    let c_vol = 0;
    volume_img.addEventListener("click", () => {
        if (volume_img.src.includes("volume-audio")) {
            c_vol = currentSong.volume;
            volume_img.src = "icons/volume-xmark.svg"
            currentSong.volume = 0;
            volume_b.value = 0
        } else {
            volume_img.src = "icons/volume-audio-svgrepo-com.svg";
            currentSong.volume = c_vol;
            volume_b.value = (c_vol * 100)
        }
    })
    currentSong.addEventListener("timeupdate", (e) => {
        let c_time = Math.floor(currentSong.currentTime)
        let c_dura = Math.floor(currentSong.duration)
        if (c_time == c_dura) {
            play.src = "icons/playsong.svg"
        }
        document.querySelector(".song_duration").innerHTML = `${formatToMinutesSeconds(c_time)} / ${formatToMinutesSeconds(c_dura)}`

        document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%"
    })
    document.querySelector(".seekbar").addEventListener("click", (e) => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = percent + "%"
        currentSong.currentTime = (currentSong.duration * percent) / 100;
    })






    // load the playlists first song 
    playsong()
    currentSong.volume = volume_b.value / 100;

}


main()