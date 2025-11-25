const dropdowns=document.querySelectorAll(".dropdown select");
const baseurl="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
let button=document.querySelector("form button");
let fromcurr=document.querySelector(".from select");
let tocurr=document.querySelector(".to select");
const msg=document.querySelector(".msg");
window.addEventListener("load",async()=>{
    updateexchange();
})


for(let select of dropdowns){
    for(let code in countryList){
        let newoption=document.createElement("option");
        newoption.innerText=code;
        newoption.value=code;
        if(code==="USD" && select.name==="from"){
            newoption.selected="selected";
        }
         else if(code==="INR" && select.name==="to"){
            newoption.selected="selected";
        }
        select.append(newoption);
    }
    select.addEventListener("change",(evt)=>{
        updateflag(evt.target);
    })
}
const updateflag=(element)=>{
    let currccode=element.value;
   
    let countrycode=countryList[currccode]
       console.log(countrycode);
    let newsrc=`https://flagsapi.com/${countrycode}/flat/64.png`;
    let image=element.parentElement.querySelector("img")
    image.src=newsrc;
}

button.addEventListener("click", async (evt)=>{
    evt.preventDefault();
    updateexchange();
})

const updateexchange=async()=>{
    let amount=document.querySelector(".amount input");
    
    if(amount.value==="" || amount.value<1){
       amount.value="1";
    }
    
    const URL=`${baseurl}/${fromcurr.value.toLowerCase()}.json`;
    let response=await fetch(URL);
    let data=await response.json();
    let rate=data[fromcurr.value.toLowerCase()][tocurr.value.toLowerCase()];
    let final=rate*amount.value;
    
    msg.innerText=`${amount.value} ${fromcurr.value} = ${final} ${tocurr.value}`
    
}

