document.addEventListener("DOMContentLoaded", () => {
console.log(document.querySelector(".category"));
let category=document.querySelector(".category");
let category2=document.querySelector(".category2");
console.log(category);
if(!localStorage.getItem("categories")){
localStorage.setItem("categories",JSON.stringify(["Select Category","Salary","Business","Other"]));
let categories=JSON.parse(localStorage.getItem("categories"));

// localStorage.setItem("categories",JSON.stringify(categories));
 categories=JSON.parse(localStorage.getItem("categories"));
console.log(categories);
}
 categories=JSON.parse(localStorage.getItem("categories"));
categories.forEach(item=>{
    console.log(item)
    if(category){
category.innerHTML+=`   
    <option>${item}</option> 
`}
})
if(!localStorage.getItem("categories2")){
localStorage.setItem("categories2",JSON.stringify(["Select Category","Food","Shopping","Transport","Bills","Others"]));
let categories2=JSON.parse(localStorage.getItem("categories2"));

// localStorage.setItem("categories2",JSON.stringify(categories2));
console.log(categories2);}
categories2=JSON.parse(localStorage.getItem("categories2"));
categories2.forEach(item=>{
    if(category2){
    category2.innerHTML+=`
    <option>${item}</option>`
    }
})




let category_name_wrt_expense=document.querySelector("#category-name-wrt-expense");
let category_name_wrt_income=document.querySelector("#category-name-wrt-income");
let categoryincome=JSON.parse(localStorage.getItem("categories"));
let categoryexpense=JSON.parse(localStorage.getItem("categories2"));
let transaction=JSON.parse(localStorage.getItem("transaction"))||[];


categoryexpense.shift();
categoryincome.shift();
categoryincome.forEach(item=>{
   let total1=0;
        console.log(item.category)
        transaction.forEach(element => {
            if(element.type=="income" && element.category==item  ){
            console.log(element.category+""+element )
            total1+=Number(element.number);

    
   }
    
});
if(category_name_wrt_income){
 category_name_wrt_income.innerHTML += `
<li class="category-item">
    <span class="category-title">${item}</span>
    <span class="category-amount">Rs ${total1}</span>
    <span><button class="delete-btn" onclick="deleteCategory_income('${item}','income')">Delete</button></span>
</li>
`;
    }}
)


categoryexpense.forEach(item=>{
  let total=0;
        console.log(item.category)
        transaction.forEach(element => {
            console.log(item.category+""+element )
   if(element.category==item && element.type=="expense"){
    total+=Number(element.number);
    
   }
   
   
   
});
if( category_name_wrt_expense){
 category_name_wrt_expense.innerHTML += `
<li class="category-item">
    <span class="category-title">${item}</span>
    <span class="category-amount">Rs ${total}</span>
    <span><button class="delete-btn" onclick="deleteCategory_expense('${item}','expense')">Delete</button></span>
</li>
`;
    }}
)

console.log(transaction)

let category_input1_expense=document.querySelector("#add-category-input1");
let add_category1_expense=document.querySelector("#add_category1");
let category_input2_income=document.querySelector("#add-category-input2");
let add_category2_income=document.querySelector("#add_category2");
let category2_income=JSON.parse(localStorage.getItem("categories"));
let category1_expense=JSON.parse(localStorage.getItem("categories2"));
let list_transactions=document.querySelector("#list-transactions");
console.log(category1_expense)
console.log(add_category1_expense);

if(add_category1_expense){
add_category1_expense.addEventListener("click",(e)=>{
  e.preventDefault();
    if (category_input1_expense.value==""){
     
    }
    
    else{
        category1_expense.push(category_input1_expense.value);
        localStorage.setItem("categories2",JSON.stringify(category1_expense))
        window.location.reload();
        
console.log(category_input1_expense.value);
        


    }
})}

if(add_category2_income){
add_category2_income.addEventListener("click",(e)=>{
  e.preventDefault();
    if (category_input2_income.value==""){
     
    }
    
    else{
        category2_income.push(category_input2_income.value);
        localStorage.setItem("categories",JSON.stringify(category2_income))
       
window.location.reload();

    }
})}
});


let transaction=JSON.parse(localStorage.getItem("transaction"))||[];
function deleteCategory_income(categoryName, type) {
       let categories = JSON.parse(localStorage.getItem("categories")) || [];
categories.forEach(item=>{
if(item==categoryName){
    categories.splice(categories.indexOf(item),1);
    localStorage.setItem("categories",JSON.stringify(categories));
    transaction.forEach(element=>{
        if(element.category==categoryName && element.type==type){
            transaction.splice(transaction.indexOf(element),1);
            localStorage.setItem("transaction",JSON.stringify(transaction));
           
        }
    })
}
})
window.location.reload();
}

function deleteCategory_expense(categoryName, type) {
       let categories2 = JSON.parse(localStorage.getItem("categories2")) || [];
categories2.forEach(item=>{
if(item==categoryName){
    categories2.splice(categories2.indexOf(item),1);
    localStorage.setItem("categories2",JSON.stringify(categories2));
    transaction.forEach(element=>{
        if(element.category==categoryName && element.type==type){
            transaction.splice(transaction.indexOf(element),1);
            localStorage.setItem("transaction",JSON.stringify(transaction));
            
        }
    })
}
})
window.location.reload();
}