//sintassi delle promise
fetch("cake.jpg") //una fetch è una funzione async che ci restituisce una promise
  .then(response => {
    if (!response.ok) {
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

//creazione di una propria promise

// let timeoutPromise = new Promise((resolve, reject) => {
//     setTimeout(function () {
//         resolve("success");
//     }, 2000);
// });

function timeoutPromise(message, interval) {
  return new Promise((resolve, reject) => { //questa funzione ritorna una promise
    if (message === "" || typeof message !== "string") { //check dei parametri e reject se non vanno bene
      reject("message is empty or not a string");
    } else if (interval < 0 || typeof interval !== "number") {
      reject("interval is negative or not a number");
    } else {
      setTimeout(function () { 
        resolve(message); //se i parametri vanno bene la promise viene risolta restituendo un message dopo 1000 millisecondi
      }, interval)
    }
  })
}

timeoutPromise("hi there", 1000) //se la promise viene risolta correttamente, il message viene passato al then
  .then(message => {
    alert(message);
  })
  .catch(e => {
    console.log("error: " + e);
    
  })

  //async e await
  async function hello(){ //async ci permette di rendere una funzione asincrona, pur scrivendola come una sincrona
    return greeting = await Promise.resolve("hello"); //await è la kwyword che mettiamo quando stiamo aspettandoil risultato di una promise
  }

  hello().then((value) => {
    console.log(value);
  })

  //riscrittura della funzione di prima con async e await
  async function myFetch(){
    let response = await fetch("cake.jpg");
    let myBlob = await response.blob();

    let objectURL = URL.createObjectURL(myBlob); 
    let image = document.createElement("img");
    image.src = objectURL; 
    image.classList.add("fetched-image"); 
    document.body.appendChild(image);
  }

  myFetch().catch(e => {
    console.log("There has been a problem with your fetch operation: " + e.message);    
  })