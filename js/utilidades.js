var urlBase = 'https://api.jikan.moe/v4/top/anime?type=ona'

function consumirListanime(){
    fetch(endPoint)
    .then(respuesta => respuesta.json())
    .then(listAnimeJSON =>{
        adicionarDatosTabla(listAnimeJSON)

    })

}

function adicionarDatosTabla (listAnimeJSON){
    var fila = listAnimeJSON.insertRow(-1)

    var columnaNombreIngles = fila.insertCell(0)
    var columnaNombreJapones = fila.insertCell(1)
    var columnaImagen = fila.insertCell(2)
    var columnaNumeroDeEpisodios = fila.insertCell(3)
    var columnaDuracion = fila.insertCell(4)

    columnaNombreIngles.innerHTML = list.name.english
    columnaNombreJapones.innerHTML = list.name.japanese
    columnaImagen.innerHTML = list.image
    columnaNumeroDeEpisodios = list.number.episode
    columnaDuracion = list.duration
}

