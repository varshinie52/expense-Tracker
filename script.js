const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const addBtn = document.getElementById("addBtn");
const expenseList = document.getElementById("expenseList");
const totalElement = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

displayExpenses();

addBtn.addEventListener("click", () => {

    const title = titleInput.value;
    const amount = Number(amountInput.value);

    if(title === "" || amount <= 0){
        alert("Enter valid data");
        return;
    }

    const expense = {
        id: Date.now(),
        title: title,
        amount: amount
    };

    expenses.push(expense);

    saveExpenses();
    displayExpenses();

    titleInput.value = "";
    amountInput.value = "";
});

function displayExpenses(){

    expenseList.innerHTML = "";

    let total = 0;

    expenses.forEach((expense) => {

        total += expense.amount;

        const li = document.createElement("li");

        li.innerHTML = `
            ${expense.title} - ₹${expense.amount}
            <button onclick="deleteExpense(${expense.id})">
                Delete
            </button>
        `;

        expenseList.appendChild(li);
    });

    totalElement.textContent = total;
}

function deleteExpense(id){

    expenses = expenses.filter(
        expense => expense.id !== id
    );

    saveExpenses();
    displayExpenses();
}

function saveExpenses(){
    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );
}