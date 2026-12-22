// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries
  import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyA0McOvcPQDTIYv2jFnEpY6i-wVlJ69a94",
    authDomain: "proyecto-limpieza-7c80b.firebaseapp.com",
    projectId: "proyecto-limpieza-7c80b",
    storageBucket: "proyecto-limpieza-7c80b.firebasestorage.app",
    messagingSenderId: "341530637269",
    appId: "1:341530637269:web:892fcffd734ba160ae035c"
  };

  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);

  document.addEventListener("DOMContentLoaded", function(){
    const botonEnviar = document.querySelector("#btnEnviar");

    if(botonEnviar){
      botonEnviar.addEventListener("click", async function() {
        const ubicacion = document.getElementById("ubicacion").value;
        const descripcion = document.getElementById("descripcion").value;

        if(!ubicacion || !descripcion) {
          alert("⚠️por favor llena ambos campos para poder enviar tu reporte");
          return;
        }

        try {
          await addDoc(collection(db, "reportes"), {
            ubicacion: ubicacion,
            descripcion: descripcion,
            fecha: new Date()
          });

          alert("✅ ¡reporte enviado con exito! muchas grasias por avisarnos");
          document.getElementById("ubicacion").Value = "";
          document.getElementById("descripcion").value = "";

        } catch (error) {
          console.error("error al guardar: ", error);
          alert("❌ lo sentimos, hubo un fallo al enviar el reporte, intenta nuevamente");
        }
      });
    }else{
      console.log("No se encontro el boton con id: btnEnviar, revisa tu html");
    }
  });
