import Storage from "../services/Storage.js";

export default class TransactionController {

    constructor() {
        this.transactions = Storage.getTransactions();
    }

    add(transaction) {
        this.transactions.push(transaction);
        Storage.saveTransactions(this.transactions);
    }

    update(updatedTransaction) {
        this.transactions = this.transactions.map(t =>
            t.id === updatedTransaction.id ? updatedTransaction : t
        );
        Storage.saveTransactions(this.transactions);
    }

    delete(id) {
        this.transactions = this.transactions.filter(t => t.id !== id);
        Storage.saveTransactions(this.transactions);
    }

    getAll() {
        return this.transactions;
    }

    getSummary() {
        let income = 0, expense = 0;

        this.transactions.forEach(t => {
            if (t.category === "income") income += t.amount;
            else expense += t.amount;
        });

        return {
            income,
            expense,
            balance: income - expense
        };
    }
}