function getDog() {
    let code=document.getElementById("code").value;
    if(!code) {
        alert("Enter a status code");
        return;
    }
    let url='https://http.dog/${code}.jpg';
    const finalresult=await result.json();
    document.getElementById("result").innerHTML=`<img src="${url}" width="400" />`; 
}