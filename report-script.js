let selecteddate=document.querySelector("#dateRange");
let transacted_data=JSON.parse(localStorage.getItem("transaction"))||[];
let Total_Transactions=document.querySelector(".Total-Transactions");
let bar_chart=document.querySelector(".bar-chart");
let categories2=JSON.parse(localStorage.getItem("categories2"))||[];
let bar_chart2=document.querySelector(".bar-chart2");
let actualbar=document.querySelector(".actual-barchart");
let mychart;
flatpickr(selecteddate, {
    mode: "range",
    dateFormat: "Y-m-d",
});
 let incomearray=[];
    let expensearray=[];
    let data1=[];
    let mylabels=[];
selecteddate.addEventListener(("change"),()=>{
data1=[];
mylabels=[];
     let income=0;
    let expense=0;
 incomearray=[];
 expensearray=[];
    let [start,end]=selecteddate.value.split("to");
    transacted_data.forEach(data => {
        // console.log(data);
        if(new Date(data.date)>=new Date(start) && new Date(data.date)<=new Date(end)){
            console.log(data);
        if(data.type=="income"){
           income+=Number(data.number);
      
       incomearray.push(
        {
        income_value:data.number,
        income_source:data.category
        }
       )

        }
        else{
            expense+=Number(data.number);
      data1.push(data.number);
      mylabels.push(data.category);
        expensearray.push({
              expense_value:data.number,
       expense_source:data.category
        }
        )
        }
        }
        console.log("income",income);
        console.log("expense",expense);
    });
    
Total_Transactions.innerHTML=`

<h2 style="margin:7px">Transactions</h2>
<h3 style="margin:5px">Total Income : ${income}</h3>
<h3 style="margin:5px">Total Expense : ${expense}</h3>

`

bar_chart.innerHTML=`<h1>Income</h1>`
incomearray.forEach(data=>{
bar_chart.innerHTML+=`<p>Amount obtained from ${data.income_source} is ${data.income_value}</p>`
})
bar_chart2.innerHTML=`<h1>Expenses</h1>`
expensearray.forEach(data=>{
    bar_chart2.innerHTML+=`<p>Amount Spent on ${data.expense_source} is ${data.expense_value}</p>`
})
if(mychart){
    mychart.destroy()
}
mychart= new Chart(actualbar,{
    type:"bar",
    data:{
        labels:mylabels,
        datasets:[{
            label:"Expenses",
            data:data1
        }]
    }
});
})
bar_chart.innerHTML=""
bar_chart2.innerHTML=""

console.log(incomearray);

