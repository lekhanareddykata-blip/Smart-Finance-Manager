let income=25000;
let expenses=8500;
let balance=income-expenses;
let balanceElement = document.querySelector("#total-balance");
balanceElement.textContent = "₹" + balance;
let incomeElement = document.querySelector("#total-income");
let expensesElement = document.querySelector("#total-expenses");
incomeElement.textContent = "₹" + income;
expensesElement.textContent = "₹" + expenses;
let transactionForm=document.querySelector("#transaction-form");
transactionForm.addEventListener("submit",function(event){
    event.preventDefault();
    let nameInput=document.querySelector("#transaction-name");
    let transactionName=nameInput.value;
    let amountInput=document.querySelector("#transaction-amount");
    let transactionAmount=Number(amountInput.value);
    let typeInput=document.querySelector("#transaction-type");
    let transactionType=typeInput.value;
    let categoryInput=document.querySelector("#transaction-category");
    let transactionCategory=categoryInput.value;
    let transaction={
        name:transactionName,
        amount:transactionAmount,
        type:transactionType,
        category:transactionCategory
    };  
    let transactionContainer=document.querySelector("#transactions");
    let transactionElement=document.createElement("div");
    transactionElement.classList.add("transaction");
    let nameElement=document.createElement("p");
    nameElement.textContent=transactionName;
    let categoryElement=document.createElement("p");
    categoryElement.textContent=transactionCategory;
    let amountElement=document.createElement("p");
    amountElement.textContent="₹"+transactionAmount;
    transactionElement.appendChild(nameElement);
    transactionElement.appendChild(categoryElement);
    transactionElement.appendChild(amountElement);
    transactionContainer.appendChild(transactionElement);
    if(transactionType==="income"){
        income+=transactionAmount;
    }else{
        expenses+=transactionAmount;
    }
    balance=income-expenses;
    incomeElement.textContent="₹"+income;
    expensesElement.textContent="₹"+expenses;
    balanceElement.textContent="₹"+balance;
    transactionForm.reset();
});
