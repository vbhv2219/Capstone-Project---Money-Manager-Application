export default class Storage {

    static getTransactions() {
        return JSON.parse(localStorage.getItem("transactions")) || [];
    }

    static saveTransactions(transactions) {
        localStorage.setItem("transactions", JSON.stringify(transactions));
    }
}