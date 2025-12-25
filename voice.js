function startVoice(){
    let rec=new(window.SpeechRecognition||window.webkitSpeechRecognition)();
    rec.lang="id-ID";
    rec.onresult=e=>{
        document.getElementById("prompt").value=e.results[0][0].transcript;
        send();
    }
    rec.start();
}

function speak(text){
    let ut = new SpeechSynthesisUtterance(text);
    ut.lang="id-ID"; speechSynthesis.speak(ut);
}