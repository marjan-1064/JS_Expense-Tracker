let incomeform=document.getElementsByClassName("income-form");
let expenseform=document.getElementsByClassName("expense-form");

let btnsubmit=document.querySelector(".submit-btn");
let number=document.querySelector(".number");
let date=document.querySelector(".date");
let category_1=document.querySelector(".category");
let description=document.querySelector(".description");

let btnsubmit2=document.querySelector(".submit-btn2");
let number2=document.querySelector(".number2");
let date2=document.querySelector(".date2");
let category_2=document.querySelector(".category2");
let description2=document.querySelector(".description2");

let table=document.querySelector(".transaction-table");
let rows=document.querySelectorAll("tr");
let id=0;
let income_btn=document.querySelector("#income");
let expense_btn=document.querySelector("#myexpense");
let btn_type="income";
let tableBody = document.querySelector("#tableBody");
expense_btn.addEventListener("click",()=>{
    btn_type="expense";
    expense_btn.style="border:2px solid yellow";
    income_btn.style="border:none;"
   incomeform[0].style.display = "none";
expenseform[0].style.display = "flex";
    console.log(expenseform);
console.log(expenseform.length);

})

income_btn.addEventListener("click",()=>{
    btn_type="income";
    income_btn.style="border:2px solid yellow";
    expense_btn.style="border:none;"
    incomeform[0].style.display = "flex";
expenseform[0].style.display = "none";


})
let number_error=document.querySelector("#number_error")
 number_error.innerContent="";
let transacted_data=JSON.parse(localStorage.getItem("transaction"))||[];
   income_btn.style="border:2px solid yellow";
    expense_btn.style="border:none;"
let income=JSON.parse(localStorage.getItem("income"))??0;
let expense=JSON.parse(localStorage.getItem("expense"))??0;
let balance=JSON.parse(localStorage.getItem("balance")) ?? 0;
btnsubmit.addEventListener("click",(event)=>{
    event.preventDefault();
    if(number.value!=="" && date.value!=="" && category_1.value!=="" && description.value!==""){
        if(number.value>0){
            number_error.innerText="";
            if(income==0){
                localStorage.setItem("income",number.value);
                 localStorage.setItem("balance",number.value);
            }
console.log(number.value);
console.log(date.value);
console.log(description.value);
console.log(category_1.value);
let transaction={
    description:description.value,
    number:number.value,
    date:date.value,
    category:category_1.value,
    type:btn_type
}
// localStorage.setItem("transaction",JSON.stringify(transaction));
console.log(transaction.description);
transacted_data.push(transaction);
localStorage.setItem("transaction",JSON.stringify(transacted_data));
window.location.reload();
    }
else{
    number_error.innerText=`Please enter a positive number`
}}
});
 number_error.innerContent="";
 let   number_error2=document.querySelector("#number_error2");
btnsubmit2.addEventListener("click",(event)=>{
    event.preventDefault();
if(number2.value!=="" && date2.value!=="" && category_2.value!=="" && description2.value!==""){
     if(number2.value>0){
            number_error2.innerText="";
           console.log(balance)
if(number2.value>balance){
    number_error2.innerText=`Expense cannot be greater than balance`
}
else{
let transaction={
    description:description2.value,
    number:number2.value,
    date:date2.value,
    category:category_2.value,
    type:btn_type
}
// localStorage.setItem("transaction",JSON.stringify(transaction));
console.log(transaction.description);
transacted_data.push(transaction);
localStorage.setItem("transaction",JSON.stringify(transacted_data));
window.location.reload();
}}
else{
    number_error2.innerText=`Please enter a positive number`
}}
});

 number_error.innerText="";
  number_error2.innerText="";

 tableBody.innerHTML = "";
transacted_data=JSON.parse(localStorage.getItem("transaction"))||[];
console.log(table);
transacted_data.forEach(element => {
  
    id+=1
tableBody.innerHTML+=`
<tr>
<td>${id}</td>
<td>${element.date}</td>
<td>${element.description}</td>
<td>${element.category}</td>
<td>${element.type}</td>
<td>${element.number}</td>
<td><button class="delete-btn" onclick="deleteRow(${id-1})">Delete</button></td>
</tr>
`

});
function deleteRow(index) {
    transacted_data.splice(index, 1);
    localStorage.setItem("transaction", JSON.stringify(transacted_data));
    window.location.reload();
}
