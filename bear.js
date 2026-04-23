function bear() {
  const url = "https://placebear.com/200/300";
  const image=document.createElement("image");
  image.src=url;
  image.width=200;

  document.getElementById("image").innerHTML =`<img src="${url}" alt="Bear" width="320" />`;

}