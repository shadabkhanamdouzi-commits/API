async function potter(){
    const conatainer=document.getElementById('container') conatainer.innerHTML="loading.....";
   const res= await fetch('https://potterapi-fedeperin.vercel.app/en/spells');
   const spells = await res.json()
   return spells
   let books=finalresult.data[0]
   document.getElementById('container').innerText=books
}