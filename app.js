async function WANAI_brain(input){

    if(isMath(input)) return calc(input);
    if(isImageQuery(input)) return await visionAnswer(input);
    if(isOnlineNeeded(input)) return await onlineLLM(input); // Future GPT fallback
    return await offlineLLM(input);  // Model Offline Thinking
}

async function send(){
    let text = document.getElementById("prompt").value;
    addChat("user",text);
    addTyping();
    
    let response = await WANAI_think(text);
    removeTyping();
    addChat("wanai", response);
    speak(response);
}

async function WANAI_think(q){
    console.log("AI thinking... multi-step reasoning");
    return await WANAI_brain(q);
}

function addChat(sender,msg){
    chat.innerHTML+=`<div class="${sender}">${msg}</div>`;
    chat.scrollTo(0,chat.scrollHeight);
}