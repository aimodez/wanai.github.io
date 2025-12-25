async function vision(event){
    let file = event.target.files[0];
    let imgUrl = URL.createObjectURL(file);
    addChat("user","(Mengupload gambar...)");
    addChat("user",`<img src="${imgUrl}" style="max-width:150px;border-radius:10px">`);

    // nanti kita sambung ke vision model offline/online
}