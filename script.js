const BASE_URL = "https://v6.exchangerate-api.com/v6/d1996027363ffbe9784269cb/latest/USD";

const dropdowns = document.querySelectorAll(".dropdown select")
const btn = document.querySelector("button")

for (let select of dropdowns)
{
    for (currCode in countryList)
    {
        let newOption = document.createElement('option');
        newOption.innerText = currCode;
        newOption.value = currCode;
        if(select.name =="from" && currCode === "USD")
        {
            newOption.selected = "selected"
        }
        if(select.name =="to" && currCode === "PKR")
        {
            newOption.selected = "selected"
        }
        select.append(newOption)
    }
    select.addEventListener("change", (evt) =>{
        updateFlag(evt.target);
    })

}
const updateFlag = (element) => {
    const countryCode = countryList[element.value]
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`
    let img  = element.parentElement.querySelector("img");
    img.src = newSrc;
}
btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    let amount  = document.querySelector("input")
    let amountVal  = amount.value;
    if(amountVal<0 || amountVal == "")
    {
        amountVal = 1;
        amount.value = 1;

    }
})