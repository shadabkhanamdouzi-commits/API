async function showdogs() {
   let result= await fetch('https://http.dog/[code].jpg');
   let finalresult=await result.json();
   let container=document.getElementById("image");
   document.getElementById('container').innerHTML=`<img src="${dog.image}" width="200">`;
}
