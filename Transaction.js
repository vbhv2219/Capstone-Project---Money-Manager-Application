export default class Transaction {
    constructor(id, amount, date, category, subcategory, description) {
        this.id = id;
        this.amount = amount;
        this.date = date;
        this.category = category;
        this.subcategory = subcategory;
        this.description = description;
    }
}