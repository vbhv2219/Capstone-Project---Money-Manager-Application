export default class Validator {

    static validate(data) {
        let errors = {};

        if (!data.amount || data.amount <= 0) {
            errors.amount = "Invalid amount";
        }

        let today = new Date().toISOString().split("T")[0];
        if (data.date > today) {
            errors.date = "Future date not allowed";
        }

        if (!data.category) {
            errors.category = "Select category";
        }

        if (!data.subcategory) {
            errors.subcategory = "Select subcategory";
        }

        if (data.description.length > 100) {
            errors.description = "Too long";
        }

        return errors;
    }
}