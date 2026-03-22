async function searchMusic(){
    let artist = document.getElementById("artist").value;

    let url = "https://itunes.apple.com/search?term="+artist + "&entity=song&limit=20";

    let response = await fetch(url);
    let data = await response.json();
    let songs = data.results;
    let output="";

    songs.forEach(song => {
        output +=`
        <div>
        <h3>${song.trackName}</h3>
        <p>${song.artistName}</p>
        <img src="${song.artworkUrl100}">
        <br>
        <audio controls src="${song.previewUrl}"></audio>
        </div>
        `;
    
    });

    document.getElementById("results").innerHTML = 
    output;

}
document.addEventListener("play",function(e){
    let audios = document.getElementsByTagName("audio");
    for(let i=0;i<audios.length;i++){
        if(audios[i]!=e.target){
            audios[i].pause();
        }
    }
},true);