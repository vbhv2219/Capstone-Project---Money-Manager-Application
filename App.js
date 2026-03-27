import Transaction from "./models/Transaction.js";
import TransactionController from "./controllers/TransactionController.js";
import Validator from "./utils/Validator.js";

const controller = new TransactionController();

const form = document.getElementById("transactionForm");
const list = document.getElementById("transactionList");

let editId = null;

function render() {
    list.innerHTML = "";

    controller.getAll().forEach(t => {
        list.innerHTML += `
            <tr>
                <td>${t.date}</td>
                <td>${t.category}</td>
                <td>${t.subcategory}</td>
                <td>${t.description}</td>
                <td>${t.amount}</td>
                <td>
                    <button onclick="edit('${t.id}')">Edit</button>
                    <button onclick="del('${t.id}')">Delete</button>
                </td>
            </tr>
        `;
    });

    updateSummary();
}

function updateSummary() {
    const summary = controller.getSummary();

    document.getElementById("income").textContent = summary.income;
    document.getElementById("expense").textContent = summary.expense;
    document.getElementById("balance").textContent = summary.balance;
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    try {
        const data = {
            amount: parseFloat(amount.value),
            date: date.value,
            category: document.querySelector("input[name='category']:checked")?.value,
            subcategory: subcategory.value,
            description: description.value
        };

        const errors = Validator.validate(data);

        if (Object.keys(errors).length > 0) {
            alert("Validation Error");
            return;
        }

        if (editId) {
            controller.update(new Transaction(editId, ...Object.values(data)));
            editId = null;
        } else {
            controller.add(new Transaction(Date.now(), ...Object.values(data)));
        }

        render();
        form.reset();

    } catch (err) {
        console.error("Error:", err);
    }
});

window.del = function(id) {
    if (confirm("Delete?")) {
        controller.delete(id);
        render();
    }
};

window.edit = function(id) {
    const t = controller.getAll().find(t => t.id == id);

    amount.value = t.amount;
    date.value = t.date;
    description.value = t.description;

    editId = id;
};

render();   