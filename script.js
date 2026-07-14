// ===============================================
// SMART EXPENSE TRACKER
// Part 4A-1
// Variables + Local Storage + Initialization
// ===============================================

// Transaction Array
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Budget
let budget = Number(localStorage.getItem("budget")) || 0;

// Current Editing Index
let editIndex = -1;

// ==========================
// Form Elements
// ==========================

const expenseForm = document.getElementById("expenseForm");

const title = document.getElementById("title");

const amount = document.getElementById("amount");

const type = document.getElementById("type");

const category = document.getElementById("category");

const date = document.getElementById("date");

// ==========================
// Dashboard
// ==========================

const income = document.getElementById("income");

const expense = document.getElementById("expense");

const balance = document.getElementById("balance");

const saving = document.getElementById("saving");

// ==========================
// Monthly Report
// ==========================

const monthIncome = document.getElementById("monthIncome");

const monthExpense = document.getElementById("monthExpense");

const monthSaving = document.getElementById("monthSaving");

// ==========================
// Statistics
// ==========================

const highestIncome = document.getElementById("highestIncome");

const highestExpense = document.getElementById("highestExpense");

const totalTransactions = document.getElementById("totalTransactions");

const savingRate = document.getElementById("savingRate");

// ==========================
// Budget
// ==========================

const budgetInput = document.getElementById("budget");

const saveBudget = document.getElementById("saveBudget");

const progress = document.getElementById("progress");

const budgetMessage = document.getElementById("budgetMessage");

// ==========================
// Search & Filter
// ==========================

const search = document.getElementById("search");

const filterCategory = document.getElementById("filterCategory");

// ==========================
// Table
// ==========================

const transactionTable =
    document.getElementById("transactionTable");

// ==========================
// Buttons
// ==========================

const themeBtn =
    document.getElementById("themeBtn");

const clearData =
    document.getElementById("clearData");

const exportCSV =
    document.getElementById("exportCSV");

const downloadPDF =
    document.getElementById("downloadPDF");

// ==========================
// Save Transactions
// ==========================

function saveTransactions() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}

// ==========================
// Save Budget
// ==========================

function saveBudgetData() {

    localStorage.setItem(
        "budget",
        budget
    );

}

// ==========================
// Default Date
// ==========================

date.value =
    new Date().toISOString().split("T")[0];

// ==========================
// Loader
// ==========================

window.addEventListener("load", () => {

    const loader =
        document.getElementById("loader");

    setTimeout(() => {

        loader.style.display = "none";

    }, 1200);

});

// ==========================
// Theme Button
// ==========================

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("lightMode");

});

// ==========================
// Budget Save
// ==========================

saveBudget.addEventListener("click", () => {

    budget =
        Number(budgetInput.value);

    saveBudgetData();

    alert("Budget Saved Successfully");

});

// ==========================
// Initialize App
// ==========================

function initializeApp() {

    displayTransactions();

    updateDashboard();

    updateStatistics();

    updateMonthlyReport();

    updateBudgetBar();

}

initializeApp();
// ===============================================
// SMART EXPENSE TRACKER
// Part 4A-2
// Add Transaction + Validation
// ===============================================

// ---------------------------
// Add Transaction
// ---------------------------

expenseForm.addEventListener("submit", addTransaction);

function addTransaction(event) {

    event.preventDefault();

    const transactionTitle = title.value.trim();

    const transactionAmount = Number(amount.value);

    const transactionType = type.value;

    const transactionCategory = category.value;

    const transactionDate = date.value;

    // Validation

    if (transactionTitle === "") {

        alert("Please enter transaction title.");

        title.focus();

        return;

    }

    if (transactionAmount <= 0 || isNaN(transactionAmount)) {

        alert("Please enter a valid amount.");

        amount.focus();

        return;

    }

    if (transactionDate === "") {

        alert("Please select a date.");

        return;

    }

    const transaction = {

        id: Date.now(),

        title: transactionTitle,

        amount: transactionAmount,

        type: transactionType,

        category: transactionCategory,

        date: transactionDate

    };

    // Edit Mode

    if (editIndex >= 0) {

        transactions[editIndex] = transaction;

        editIndex = -1;

    } else {

        transactions.push(transaction);

    }

    saveTransactions();

    displayTransactions();

    updateDashboard();

    updateStatistics();

    updateMonthlyReport();

    updateBudgetBar();

    expenseForm.reset();

    date.value = new Date().toISOString().split("T")[0];

    alert("Transaction saved successfully!");

}

// ---------------------------
// Clear Form
// ---------------------------

function clearForm() {

    expenseForm.reset();

    date.value = new Date().toISOString().split("T")[0];

    editIndex = -1;

}

// ---------------------------
// Clear All Data
// ---------------------------

clearData.addEventListener("click", () => {

    const confirmDelete = confirm(
        "Are you sure you want to delete all transactions?"
    );

    if (!confirmDelete) {

        return;

    }

    transactions = [];

    saveTransactions();

    displayTransactions();

    updateDashboard();

    updateStatistics();

    updateMonthlyReport();

    updateBudgetBar();

    clearForm();

    alert("All transactions deleted successfully.");

});

// ---------------------------
// Auto Save Budget Input
// ---------------------------

budgetInput.addEventListener("change", () => {

    budget = Number(budgetInput.value);

    saveBudgetData();

    updateBudgetBar();

});

// ---------------------------
// Press Enter Support
// ---------------------------

document.addEventListener("keydown", (event) => {

    if (event.key === "Enter" &&
        document.activeElement !== search) {

        expenseForm.requestSubmit();

    }

});
// ===============================================
// SMART EXPENSE TRACKER
// Part 4A-3
// Display Transactions + Dashboard
// ===============================================

// ----------------------------
// Display Transactions
// ----------------------------

function displayTransactions(list = transactions) {

    transactionTable.innerHTML = "";

    if (list.length === 0) {

        transactionTable.innerHTML = `
            <tr>
                <td colspan="6">
                    No Transactions Found
                </td>
            </tr>
        `;

        return;

    }

    list.forEach((transaction, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>${transaction.title}</td>

            <td>₹${transaction.amount.toLocaleString()}</td>

            <td>
                <span class="${transaction.type.toLowerCase()}">
                    ${transaction.type}
                </span>
            </td>

            <td>${transaction.category}</td>

            <td>${transaction.date}</td>

            <td>

                <button
                    onclick="editTransaction(${index})"
                    class="editBtn">

                    <i class="fa-solid fa-pen"></i>

                </button>

                <button
                    onclick="deleteTransaction(${index})"
                    class="deleteBtn">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </td>

        `;

        transactionTable.appendChild(row);

    });

}

// ----------------------------
// Update Dashboard
// ----------------------------

function updateDashboard() {

    let totalIncome = 0;

    let totalExpense = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "Income") {

            totalIncome += transaction.amount;

        } else {

            totalExpense += transaction.amount;

        }

    });

    const totalBalance = totalIncome - totalExpense;

    income.textContent =
        "₹" + totalIncome.toLocaleString();

    expense.textContent =
        "₹" + totalExpense.toLocaleString();

    balance.textContent =
        "₹" + totalBalance.toLocaleString();

    saving.textContent =
        "₹" + totalBalance.toLocaleString();

}

// ----------------------------
// Update Statistics
// ----------------------------

function updateStatistics() {

    totalTransactions.textContent =
        transactions.length;

    let maxIncome = 0;

    let maxExpense = 0;

    let totalIncome = 0;

    let totalExpense = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "Income") {

            totalIncome += transaction.amount;

            if (transaction.amount > maxIncome) {

                maxIncome = transaction.amount;

            }

        } else {

            totalExpense += transaction.amount;

            if (transaction.amount > maxExpense) {

                maxExpense = transaction.amount;

            }

        }

    });

    highestIncome.textContent =
        "₹" + maxIncome.toLocaleString();

    highestExpense.textContent =
        "₹" + maxExpense.toLocaleString();

    let rate = 0;

    if (totalIncome > 0) {

        rate = ((totalIncome - totalExpense) /
                totalIncome) * 100;

    }

    savingRate.textContent =
        rate.toFixed(1) + "%";

}

// ----------------------------
// Update Monthly Report
// ----------------------------

function updateMonthlyReport() {

    const currentMonth =
        new Date().getMonth();

    const currentYear =
        new Date().getFullYear();

    let incomeTotal = 0;

    let expenseTotal = 0;

    transactions.forEach(transaction => {

        const transactionDate =
            new Date(transaction.date);

        if (
            transactionDate.getMonth() === currentMonth &&
            transactionDate.getFullYear() === currentYear
        ) {

            if (transaction.type === "Income") {

                incomeTotal += transaction.amount;

            } else {

                expenseTotal += transaction.amount;

            }

        }

    });

    monthIncome.textContent =
        "₹" + incomeTotal.toLocaleString();

    monthExpense.textContent =
        "₹" + expenseTotal.toLocaleString();

    monthSaving.textContent =
        "₹" + (incomeTotal - expenseTotal)
            .toLocaleString();

}

// ----------------------------
// Update Budget Progress
// ----------------------------

function updateBudgetBar() {

    if (budget <= 0) {

        progress.style.width = "0%";

        budgetMessage.textContent =
            "Please Set Your Monthly Budget";

        return;

    }

    let totalExpense = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "Expense") {

            totalExpense += transaction.amount;

        }

    });

    const percentage =
        Math.min((totalExpense / budget) * 100, 100);

    progress.style.width =
        percentage + "%";

    if (percentage < 60) {

        budgetMessage.textContent =
            "Excellent! Budget is under control.";

    }

    else if (percentage < 90) {

        budgetMessage.textContent =
            "Warning! You are nearing your budget limit.";

    }

    else {

        budgetMessage.textContent =
            "Budget Exceeded! Reduce your expenses.";

    }

}
// ===============================================
// SMART EXPENSE TRACKER
// Part 4B-1
// Edit, Delete, Search & Filter
// ===============================================

// ----------------------------
// Edit Transaction
// ----------------------------

function editTransaction(index) {

    const transaction = transactions[index];

    title.value = transaction.title;

    amount.value = transaction.amount;

    type.value = transaction.type;

    category.value = transaction.category;

    date.value = transaction.date;

    editIndex = index;

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

// ----------------------------
// Delete Transaction
// ----------------------------

function deleteTransaction(index) {

    const confirmDelete = confirm(
        "Do you want to delete this transaction?"
    );

    if (!confirmDelete) {

        return;

    }

    transactions.splice(index, 1);

    saveTransactions();

    displayTransactions();

    updateDashboard();

    updateStatistics();

    updateMonthlyReport();

    updateBudgetBar();

}

// ----------------------------
// Search Transactions
// ----------------------------

search.addEventListener("keyup", function () {

    const keyword = search.value.toLowerCase();

    const filtered = transactions.filter(function (item) {

        return (

            item.title.toLowerCase().includes(keyword) ||

            item.category.toLowerCase().includes(keyword) ||

            item.type.toLowerCase().includes(keyword)

        );

    });

    displayTransactions(filtered);

});

// ----------------------------
// Category Filter
// ----------------------------

filterCategory.addEventListener("change", function () {

    const selected = filterCategory.value;

    if (selected === "All") {

        displayTransactions(transactions);

        return;

    }

    const filtered = transactions.filter(function (item) {

        return item.category === selected;

    });

    displayTransactions(filtered);

});

// ----------------------------
// Search + Category Filter
// ----------------------------

function applyFilters() {

    const keyword = search.value.toLowerCase();

    const selected = filterCategory.value;

    const filtered = transactions.filter(function (item) {

        const matchSearch =

            item.title.toLowerCase().includes(keyword) ||

            item.category.toLowerCase().includes(keyword) ||

            item.type.toLowerCase().includes(keyword);

        const matchCategory =

            selected === "All" ||

            item.category === selected;

        return matchSearch && matchCategory;

    });

    displayTransactions(filtered);

}

search.addEventListener("input", applyFilters);

filterCategory.addEventListener("change", applyFilters);

// ----------------------------
// Sort by Date (Newest First)
// ----------------------------

transactions.sort(function (a, b) {

    return new Date(b.date) - new Date(a.date);

});

displayTransactions();

// ----------------------------
// Refresh Dashboard
// ----------------------------

updateDashboard();

updateStatistics();

updateMonthlyReport();

updateBudgetBar();
// ===============================================
// SMART EXPENSE TRACKER
// Part 4B-2
// Advanced Sorting, Filters & Notifications
// ===============================================

// ----------------------------
// Sort Transactions
// ----------------------------

function sortTransactions(option) {

    switch (option) {

        case "amountHigh":

            transactions.sort((a, b) => b.amount - a.amount);

            break;

        case "amountLow":

            transactions.sort((a, b) => a.amount - b.amount);

            break;

        case "name":

            transactions.sort((a, b) =>
                a.title.localeCompare(b.title));

            break;

        case "date":

            transactions.sort((a, b) =>
                new Date(b.date) - new Date(a.date));

            break;

        default:

            break;
    }

    displayTransactions();

}

// ----------------------------
// Filter Income / Expense
// ----------------------------

function filterByType(typeName) {

    if (typeName === "All") {

        displayTransactions(transactions);

        return;

    }

    const filtered = transactions.filter(item =>
        item.type === typeName
    );

    displayTransactions(filtered);

}

// ----------------------------
// Recent Transactions
// ----------------------------

function getRecentTransactions(limit = 5) {

    return [...transactions]

        .sort((a, b) =>
            new Date(b.date) - new Date(a.date)
        )

        .slice(0, limit);

}

// ----------------------------
// Transaction Counter
// ----------------------------

function updateTransactionCounter() {

    totalTransactions.textContent =
        transactions.length;

}

// ----------------------------
// Custom Notification
// ----------------------------

function showNotification(message, color = "#00c853") {

    let notify =
        document.getElementById("notify");

    if (!notify) {

        notify = document.createElement("div");

        notify.id = "notify";

        notify.style.position = "fixed";
        notify.style.top = "20px";
        notify.style.right = "20px";
        notify.style.padding = "15px 25px";
        notify.style.borderRadius = "10px";
        notify.style.color = "#fff";
        notify.style.fontWeight = "bold";
        notify.style.zIndex = "99999";
        notify.style.boxShadow =
            "0 0 15px rgba(0,0,0,.3)";
        notify.style.transition = ".4s";

        document.body.appendChild(notify);

    }

    notify.style.background = color;

    notify.innerHTML = message;

    notify.style.opacity = "1";

    notify.style.transform = "translateY(0)";

    setTimeout(() => {

        notify.style.opacity = "0";

        notify.style.transform =
            "translateY(-20px)";

    }, 2500);

}

// ----------------------------
// Success Sound
// ----------------------------

function playSuccessSound() {

    const audio = new Audio(
        "sounds/success.mp3"
    );

    audio.volume = 0.4;

    audio.play();

}

// ----------------------------
// Empty State
// ----------------------------

function checkEmptyState() {

    if (transactions.length === 0) {

        transactionTable.innerHTML = `

        <tr>

            <td colspan="6">

                <h3>No Transactions Available</h3>

            </td>

        </tr>

        `;

    }

}

// ----------------------------
// Refresh Everything
// ----------------------------

function refreshApplication() {

    displayTransactions();

    updateDashboard();

    updateStatistics();

    updateMonthlyReport();

    updateBudgetBar();

    updateTransactionCounter();

    checkEmptyState();

}
// ===============================================
// SMART EXPENSE TRACKER
// Part 4C-1
// Chart.js (Pie Chart + Bar Chart)
// ===============================================

let pieChart = null;
let barChart = null;

// ----------------------------
// Update Charts
// ----------------------------

function updateCharts() {

    let incomeTotal = 0;
    let expenseTotal = 0;

    const categoryTotals = {};

    transactions.forEach(transaction => {

        if (transaction.type === "Income") {

            incomeTotal += transaction.amount;

        } else {

            expenseTotal += transaction.amount;

        }

        if (!categoryTotals[transaction.category]) {

            categoryTotals[transaction.category] = 0;

        }

        categoryTotals[transaction.category] += transaction.amount;

    });

    const categoryLabels = Object.keys(categoryTotals);

    const categoryData = Object.values(categoryTotals);

    // Destroy old charts

    if (pieChart) {

        pieChart.destroy();

    }

    if (barChart) {

        barChart.destroy();

    }

    // ----------------------------
    // Pie Chart
    // ----------------------------

    const pieContext =
        document.getElementById("pieChart").getContext("2d");

    pieChart = new Chart(pieContext, {

        type: "pie",

        data: {

            labels: categoryLabels,

            datasets: [{

                data: categoryData,

                backgroundColor: [

                    "#00BCD4",
                    "#4CAF50",
                    "#FF9800",
                    "#E91E63",
                    "#3F51B5",
                    "#FFC107",
                    "#9C27B0",
                    "#795548",
                    "#607D8B"

                ],

                borderWidth: 2

            }]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    position: "bottom"

                }

            }

        }

    });

    // ----------------------------
    // Bar Chart
    // ----------------------------

    const barContext =
        document.getElementById("barChart").getContext("2d");

    barChart = new Chart(barContext, {

        type: "bar",

        data: {

            labels: [

                "Income",

                "Expense"

            ],

            datasets: [{

                label: "Amount",

                data: [

                    incomeTotal,

                    expenseTotal

                ],

                backgroundColor: [

                    "#4CAF50",

                    "#F44336"

                ]

            }]

        },

        options: {

            responsive: true,

            scales: {

                y: {

                    beginAtZero: true

                }

            }

        }

    });

}

// ----------------------------
// Refresh Charts
// ----------------------------

function refreshCharts() {

    updateCharts();

}

// ----------------------------
// Initialize Charts
// ----------------------------

updateCharts();
// ===============================================
// SMART EXPENSE TRACKER
// Part 4C-2
// Export CSV, Backup & Print Report
// ===============================================

// ----------------------------
// Export Transactions to CSV
// ----------------------------

exportCSV.addEventListener("click", exportToCSV);

function exportToCSV() {

    if (transactions.length === 0) {

        alert("No transactions available.");

        return;

    }

    let csv = "Title,Amount,Type,Category,Date\n";

    transactions.forEach(item => {

        csv += `"${item.title}",${item.amount},"${item.type}","${item.category}","${item.date}"\n`;

    });

    const blob = new Blob([csv], {

        type: "text/csv"

    });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download =
        "Expense_Report_" +
        new Date().toISOString().split("T")[0] +
        ".csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    showNotification("CSV Exported Successfully");

}

// ----------------------------
// Print Report
// ----------------------------

downloadPDF.addEventListener("click", printReport);

function printReport() {

    window.print();

}

// ----------------------------
// Backup Transactions
// ----------------------------

function backupData() {

    const backup = {

        transactions: transactions,

        budget: budget,

        createdAt: new Date().toLocaleString()

    };

    localStorage.setItem(

        "expense_backup",

        JSON.stringify(backup)

    );

}

// ----------------------------
// Restore Backup
// ----------------------------

function restoreBackup() {

    const backup = JSON.parse(

        localStorage.getItem("expense_backup")

    );

    if (!backup) {

        return false;

    }

    transactions = backup.transactions || [];

    budget = backup.budget || 0;

    saveTransactions();

    saveBudgetData();

    refreshApplication();

    return true;

}

// ----------------------------
// Auto Backup
// ----------------------------

function autoBackup() {

    backupData();

}

setInterval(autoBackup, 30000);

// ----------------------------
// Download Backup JSON
// ----------------------------

function downloadBackup() {

    const backup = {

        transactions,

        budget,

        exportedAt: new Date().toLocaleString()

    };

    const blob = new Blob(

        [JSON.stringify(backup, null, 2)],

        {

            type: "application/json"

        }

    );

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download =

        "Expense_Backup.json";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

}
// ===============================================
// SMART EXPENSE TRACKER
// Part 4C-3
// Dark Mode, PDF, Shortcuts & Final Initialization
// ===============================================

// ----------------------------
// Dark / Light Mode
// ----------------------------

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {

    document.body.classList.add("lightMode");

}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("lightMode");

    if (document.body.classList.contains("lightMode")) {

        localStorage.setItem("theme", "light");

    } else {

        localStorage.setItem("theme", "dark");

    }

});

// ----------------------------
// Budget Alert
// ----------------------------

function checkBudgetAlert() {

    if (budget <= 0) return;

    let totalExpense = 0;

    transactions.forEach(item => {

        if (item.type === "Expense") {

            totalExpense += item.amount;

        }

    });

    const percent = (totalExpense / budget) * 100;

    if (percent >= 100) {

        showNotification(
            "⚠ Budget Exceeded!",
            "#e53935"
        );

    }

    else if (percent >= 80) {

        showNotification(
            "⚠ Budget is 80% Used",
            "#fb8c00"
        );

    }

}

// ----------------------------
// Keyboard Shortcuts
// ----------------------------

document.addEventListener("keydown", function (e) {

    // Ctrl + S

    if (e.ctrlKey && e.key === "s") {

        e.preventDefault();

        saveTransactions();

        backupData();

        showNotification("Data Saved");

    }

    // Ctrl + E

    if (e.ctrlKey && e.key === "e") {

        e.preventDefault();

        exportToCSV();

    }

    // Ctrl + P

    if (e.ctrlKey && e.key === "p") {

        e.preventDefault();

        printReport();

    }

});

// ----------------------------
// PDF Download
// ----------------------------

async function generatePDF() {

    if (typeof html2canvas === "undefined" ||
        typeof jspdf === "undefined") {

        printReport();

        return;

    }

    const { jsPDF } = window.jspdf;

    const target = document.body;

    const canvas = await html2canvas(target);

    const image = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const width = 190;

    const height =
        (canvas.height * width) / canvas.width;

    pdf.addImage(image, "PNG", 10, 10, width, height);

    pdf.save("Expense_Report.pdf");

}

downloadPDF.removeEventListener("click", printReport);

downloadPDF.addEventListener("click", generatePDF);

// ----------------------------
// Reset Application
// ----------------------------

function resetApplication() {

    if (!confirm("Reset the complete application?")) {

        return;

    }

    localStorage.removeItem("transactions");

    localStorage.removeItem("budget");

    localStorage.removeItem("expense_backup");

    location.reload();

}

// ----------------------------
// Final Initialization
// ----------------------------

function finalInitialize() {

    displayTransactions();

    updateDashboard();

    updateStatistics();

    updateMonthlyReport();

    updateBudgetBar();

    refreshCharts();

    checkBudgetAlert();

}

finalInitialize();

// ----------------------------
// Auto Budget Check
// ----------------------------

setInterval(checkBudgetAlert, 10000);

// ----------------------------
// Welcome Notification
// ----------------------------

setTimeout(() => {

    showNotification(
        "Welcome to Smart Expense Tracker!"
    );

}, 1200);