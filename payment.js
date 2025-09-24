// Abstract Payment class/interface
class Payment {
    pay(amount) {
        throw new Error("This method must be overwritten!");
    }
}

// Concrete Payment classes
class UPIPayment extends Payment {
    pay(amount) {
        return `Paid ₹${amount} via UPI. Transaction successful!`;
    }
}

class WalletPayment extends Payment {
    pay(amount) {
        return `Paid ₹${amount} via Wallet. Transaction successful!`;
    }
}

class CODPayment extends Payment {
    pay(amount) {
        return `Cash on Delivery selected. Please keep ₹${amount} ready at delivery.`;
    }
}

class CreditCardPayment extends Payment {
    pay(amount) {
        return `Paid ₹${amount} via Credit Card. Transaction successful!`;
    }
}

// Abstract Factory Interface
class PaymentFactory {
    createPayment() {
        throw new Error("This method must be overwritten!");
    }
}

// Concrete Factories
class UPIFactory extends PaymentFactory {
    createPayment() {
        return new UPIPayment();
    }
}

class WalletFactory extends PaymentFactory {
    createPayment() {
        return new WalletPayment();
    }
}

class CODFactory extends PaymentFactory {
    createPayment() {
        return new CODPayment();
    }
}

class CreditCardFactory extends PaymentFactory {
    createPayment() {
        return new CreditCardPayment();
    }
}

// Client Code
const paymentFactories = {
    UPI: new UPIFactory(),
    Wallet: new WalletFactory(),
    COD: new CODFactory(),
    CreditCard: new CreditCardFactory(),
};

const confirmationDiv = document.querySelector(".confirmation");
const buttons = document.querySelectorAll(".payment-buttons button");

const orderAmount = 499; // Fixed order amount for demonstration

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const paymentType = btn.getAttribute("data-payment");
        const factory = paymentFactories[paymentType];
        if (!factory) {
            confirmationDiv.textContent = "Invalid payment method!";
            return;
        }
        const payment = factory.createPayment();
        const message = payment.pay(orderAmount);
        confirmationDiv.textContent = message;
    });
});
