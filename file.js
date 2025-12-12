//sintassi delle promise
fetch("cake.jpg") //una fetch è una funzione async che ci restituisce una promise
.then(response => { 
    if(!response.ok){
        throw new Error(`HTTP error! status: ${response.status}`);
    } else {
        return response.blob(); //se la risposta è ok restituisci un blob (binary large object)
    }
})
.then(myBlob => {
    let objectURL = URL.createObjectURL(myBlob); //creazione dell'url
    let image = document.createElement("img"); //creazione img (sarebbe come fare <img src="url"></img> nel body del file html)
    image.src = objectURL; //settiamo l'url per img
    image.classList.add("fetched-image"); //aggiungo una classe css per modificare le dimensioni dell'immagine che visualizzo
    document.body.appendChild(image);
})
.catch(e => { //il catch è la risposta in caso di fallimento
    console.log("There has been a problem with your fetch operation: " + e.message);
});