const balanceTxt = document.querySelector("#balance");
const incomeTxt = document.querySelector("#income");
const expenseTxt = document.querySelector("#expense");

const addBtn = document.querySelector("#add-btn");
const cancelBtn = document.querySelector("#cancel-btn");

const headerSection = document.querySelector("#head-section");
const mainSection = document.querySelector("#main-section");
const historicSection = document.querySelector("#historic-section");
const transactionSection = document.querySelector("#transaction-section");

const incomeBtn = document.querySelector("#income-btn");
const expenseBtn = document.querySelector("#expense-btn");

const incomeCategoriesDiv = document.querySelector("#income-categorie");
const expenseCategoriesDiv = document.querySelector("#expense-categorie");

const incomeBtnCategories = document.querySelectorAll(".incomeBtn");
const expenseBtnCategories = document.querySelectorAll(".expenseBtn");

const inputCardDiv = document.querySelector("#input-card");
const transactionValueTxt = document.querySelector("#transaction-value");
const confirmTransactionBtn = document.querySelector("#confirmBtn");
const removeNumBtn = document.querySelector("#removeBtn");
const numpadDiv = document.querySelector("#numpad");


class TransactionDOM {

  addTransactionNode(id, item) {
    
    const headerTable = document.createElement('div');
    headerTable.setAttribute("class", "headerTable");
    
    const typeSpan = document.createElement('span');
    typeSpan.textContent = "Type"
    const categorySpan = document.createElement('span');
    categorySpan.textContent = "Category"
    const valueSpan = document.createElement('span');
    valueSpan.textContent = '$'

    const rowTable = document.createElement('div');
    rowTable.setAttribute('id', id);
    rowTable.setAttribute('class', 'rowTable')
    if (item.type === "income") {
      rowTable.style.backgroundColor = "#34D399";
    } else {
      rowTable.style.backgroundColor = "#FB7185";
    }

    const spanTypeTxt = document.createElement('span');
    spanTypeTxt.textContent = this.GetTypeTxt(item);
    const spanCategoryTxt = document.createElement('span');
    spanCategoryTxt.textContent = this.GetCategorieTxt(item);
    const spanValueTxt = document.createElement('span');
    spanValueTxt.textContent = this.GetTransactionTxt(item);
    
    
    headerTable.appendChild(typeSpan);
    headerTable.appendChild(categorySpan);
    headerTable.appendChild(valueSpan);
    
    rowTable.appendChild(spanTypeTxt);
    rowTable.appendChild(spanCategoryTxt);
    rowTable.appendChild(spanValueTxt);
    historicSection.appendChild(headerTable);
    historicSection.appendChild(rowTable);
  }

  GetBalanceTxt() {
    return `$${transactionMap.GetCurrentBalance()}`;
  }

  GetIncomeTxt() {
    return `$${transactionMap.GetIncomeValue()}`;
  }

  GetExpenseTxt() {
    return `$${transactionMap.GetExpenseValue()}`;
  }
  
  GetTypeTxt(item) {
    return `${item.type}`;
  }
  
  GetCategorieTxt(item) {
    return `${item.categorie}`;
  }
  
  GetTransactionTxt(item) {
    return `$${item.value}`;
  }

}

const transactionMap = new TransactionMap();
const transactionDom = new TransactionDOM();

addBtn.addEventListener('click', () => {
  headerSection.style.display = "none";
  mainSection.style.display = "none";
  transactionSection.style.display = "block";
});

incomeBtnCategories.forEach(btn => {
  btn.addEventListener('click', () => {
    removeClass(incomeBtnCategories, "selected");
    inputCardDiv.classList.remove("hidden");
    
    btn.classList.add("selected");
  })
})

expenseBtnCategories.forEach(btn => {
  btn.addEventListener('click', () => {
    removeClass(expenseBtnCategories, "selected");
    inputCardDiv.classList.remove("hidden");
    
    btn.classList.add("selected");
  })
})

cancelBtn.addEventListener('click', () => {
  headerSection.style.display = "block";
  mainSection.style.display = "block";
  transactionSection.style.display = "none";

  ResetInput(transactionValueTxt);
  removeClass(expenseBtnCategories, "selected");
  removeClass(incomeBtnCategories, "selected");
  inputCardDiv.classList.add("hidden");
})

incomeBtn.addEventListener("click", () => {
  selectType("income");
  incomeCategoriesDiv.style.display = "grid";
  expenseCategoriesDiv.style.display = "none";

  removeClass(expenseBtnCategories, "selected");
  inputCardDiv.classList.add("hidden");
})

expenseBtn.addEventListener("click", () => {
  selectType("expense");
  expenseCategoriesDiv.style.display = "grid";
  incomeCategoriesDiv.style.display = "none";

  removeClass(incomeBtnCategories, "selected");
  inputCardDiv.classList.add("hidden");
})

numpadDiv.addEventListener('click', (event) => {
  if (event.target instanceof HTMLButtonElement && event.target.hasAttribute('value')) {
    const buttonValue = event.target.value;
    const currentValue = transactionValueTxt.textContent;

    if (currentValue.length < 15) {
      if (currentValue === '0') {
        transactionValueTxt.textContent = buttonValue;
      } else {
        transactionValueTxt.textContent += buttonValue;
      }
    }
  }
});

removeNumBtn.addEventListener('click', () => {
  const currentValue = transactionValueTxt.textContent;
  if (currentValue === "0") {
    transactionValueTxt.textContent = currentValue;
  } else {
    transactionValueTxt.textContent = currentValue.slice(0, -1) || "0";
  }
})

confirmTransactionBtn.addEventListener('click', () => {
  const value = Number.parseFloat(transactionValueTxt.textContent);
  const type = GetSelectedType(incomeBtn, expenseBtn);
  const categorie = GetSelectedCategorie(incomeBtnCategories, expenseBtnCategories);

  if (value === 0) {
    window.alert('You need to enter a value!');
    return;
  }
  
  const { id, item } = transactionMap.addTransaction(value, type, categorie);
  transactionDom.addTransactionNode(id, item);

  balanceTxt.textContent = transactionDom.GetBalanceTxt();
  incomeTxt.textContent = transactionDom.GetIncomeTxt();
  expenseTxt.textContent = transactionDom.GetExpenseTxt();
  
  ResetInput(transactionValueTxt);
  headerSection.style.display = "block";
  mainSection.style.display = "block";
  transactionSection.style.display = "none";
  removeClass(expenseBtnCategories, "selected");
  removeClass(incomeBtnCategories, "selected");
  inputCardDiv.classList.add("hidden");
})

selectType("income");