let balance_card=document.querySelector("#balance");
let income_card=document.querySelector("#income");
let expense_card=document.querySelector("#expense");
let month_card=document.querySelector("#month");
let expense_section1=document.querySelector("#expense-section1");
let expense_section2=document.querySelector("#expense-section2");
let h3_expense_section1=expense_section1.querySelector("h3");
let food_expense_section2=document.querySelector("#percent-food");

let transport_expense_section2=document.querySelector("#percent-transport");
let shopping_expense_section2=document.querySelector("#percent-shopping");
let bills_expense_section2=document.querySelector("#percent-bills");
let others_expense_section2=document.querySelector("#percent-others");
let transacted_data=JSON.parse(localStorage.getItem("transaction"))||[];
let income=0;
let balance=0;
let expense=0;
transacted_data.forEach(item=>{
    if(item.type=="income"){
    balance+=Number(item.number);
income+=Number(item.number);}
})
localStorage.setItem("income",JSON.stringify(income));
transacted_data.forEach(item=>{
    if(item.type=="expense"){
    expense+=Number(item.number);}
    balance=income-expense;
})
localStorage.setItem("expense",JSON.stringify(expense));
localStorage.setItem("balance",JSON.stringify(balance));
let monthincome=0;
let today=new Date()
transacted_data.forEach(item=>{
   let date=new Date(item.date);
   let month=date.getMonth();
   if(month==today.getMonth()){
    if(item.type=="expense"){
      monthincome+=Number(item.number);
    }
   }
})

let list_transactions=document.querySelector("#list-transactions");
let length=0;
let shopping=0;
let shopping_expense=0;
let food_exp=0;
let transport_exp=0;
let others_exp=0;
let bills_exp=0;
let food=0;
let transport=0;
let others=0;
let bills=0
h3_expense_section1.innerHTML=`${expense}`
let categories2=JSON.parse(localStorage.getItem("categories2"));
categories2.shift()
categories2.forEach(item=>{
    console.log(item)
    let total=0;
    transacted_data.forEach(element=>{
        if(element.type=="expense" && item==element.category){
            total+=Number(element.number);
        }
            console.log(item)


    })
   list_transactions.innerHTML+=`
    <div class="transaction-item">
    <p class="name-item">${item}</p>
    <h4 class="percent-item">Rs ${total}</h4>
</div>
`
})


function randomColor() {
    return "#" + Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0");
}
let finaltotal=0;
categories2.forEach(item=>{
 transacted_data.forEach(element=>{
        if(element.type=="expense" && item==element.category){
            finaltotal+=Number(element.number);
        }});})
 categories2=JSON.parse(localStorage.getItem("categories2"));
categories2.shift()
let color1=0;
let percent=0;
   let colors=[];
categories2.forEach(item=>{
    console.log(item)
    let total=0;
    transacted_data.forEach(element=>{
        if(element.type=="expense" && item==element.category){
            total+=Number(element.number);
        }
       
            console.log(item)
        

    })
    if(finaltotal!=0){
      percent=Math.round(total/finaltotal*100);}
     color1=randomColor();
   expense_section2.innerHTML+=`
   <li id=${item}><p id="expense-name"><i class="fa-solid fa-circle" style="font-size:8px; margin-right:8px; color:${color1}"  ></i>${item}</p> <p id=percent-${item}>${percent}%</p></li>
     `
  
     colors.push({
        color:color1,
        percent:percent
     })
     localStorage.setItem("colors",JSON.stringify(colors));

    })
    let mycolors=JSON.parse(localStorage.getItem("colors"))||[];
    let start=0;
    let end=0;
    let gradient="";
    mycolors.forEach((item,index)=>{
        console.log(item);
        end=start+item.percent;
        gradient+=`${item.color} ${start}% ${end}%`;
        if(index!=mycolors.length-1){
           gradient+=","
        }
         start=end;
    
     
    })
     expense_section1.style.background = `conic-gradient(${gradient})`;



let amount=balance_card.querySelector("h3");
let incomes=income_card.querySelector("h3");
let expenses=expense_card.querySelector("h3");
let month=month_card.querySelector("h3");
amount.innerHTML="Rs "+balance;
incomes.innerHTML="Rs "+income;
expenses.innerHTML="Rs "+expense;
month.innerHTML="Rs "+monthincome;

let percent2_food=document.querySelector("#percent2-food");
let percent2_shop=document.querySelector("#percent2-shop");
let percent2_trans=document.querySelector("#percent2-trans");
let percent2_bills=document.querySelector("#percent2-bill");
let percent2_others=document.querySelector("#percent2-others");
let third_row_section=document.querySelector(".third-row-section");

categories2.forEach(item=>{
    console.log(item)
    let total=0;
    transacted_data.forEach(element=>{
        if(element.type=="expense" && item==element.category){
            total+=Number(element.number);
        }
            console.log(item)


    })
    percent=Math.round(total/finaltotal*100);
   third_row_section.innerHTML+=`
     <li id=${item}><p class="expense-name3 progress-${item}">${item}</p> 
       
    <p class="percent_4">Rs ${total}</p></li>`
    console.log(third_row_section)
    console.log(percent);
let expense_name3=document.querySelector(`.progress-${item}`);
    expense_name3.style.setProperty("--progress",`${percent}%`);
    expense_name3.style.setProperty("--color",randomColor());
    expense_name3.classList.add("animate");
    console.log(third_row_section)
})

// localstorage sy category leni hai expense wali phir transaction ko access krna hai aur 
// ab trnsaction ky type check krni hai k agar expense hai toh category match
// aur us category k liye number add krna hai aur phir us ko display krwana
// class bhi new add krni us specific item k liye

console.log("Income:", income);
console.log("Expense:", expense);
console.log("Balance:", balance);
console.log(transacted_data)