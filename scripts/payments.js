function showPaymentError(message) {
  const errorBox = document.querySelector("#payment-error");

  errorBox.textContent = message;
  errorBox.hidden = false;
}

(() => {
  const user = JSON.parse(localStorage.getItem("g6_user") || "null");

  if (!user) {
    window.location.href = "login.html";
    return;
  }

  const read = (key, fallback = "[]") =>
    JSON.parse(localStorage.getItem(key) || fallback);

  const money = (amount) =>
    "GHS " +
    Number(amount || 0).toLocaleString("en-GH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const escapeHTML = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );

  let quotations = read("g6_quotations").filter(
    (q) => q.clientEmail === user.email && q.status === "accepted",
  );

  let payments = read("g6_payments").filter(
    (p) => p.clientEmail === user.email,
  );

  let selectedQuote = null;

  const list = document.querySelector("#payment-list");
  const formSection = document.querySelector("#payment-form-section");
  const paymentForm = document.querySelector("#payment-form");
  const confirmation = document.querySelector("#payment-confirmation");

  function paidFor(ref) {
    return payments
      .filter((p) => p.quotationRef === ref)
      .reduce((sum, p) => sum + Number(p.amount || 0), 0);
  }

  function render() {
    let totalPaid = 0;
    let outstanding = 0;
    let pending = 0;

    quotations.forEach((q) => {
      const paid = paidFor(q.ref);
      totalPaid += paid;
      outstanding += Math.max(0, Number(q.amount) - paid);

      if (paid < Number(q.amount)) {
        pending++;
      }
    });

    document.querySelector("#total-paid").textContent = money(totalPaid);
    document.querySelector("#outstanding").textContent = money(outstanding);
    document.querySelector("#pending-payments").textContent = pending;

    if (!quotations.length) {
      list.innerHTML = `
        <tr>
          <td colspan="7" class="empty-message">
            No accepted quotations available for payment yet.
            Accept a quotation to proceed with payment.
          </td>
        </tr>
      `;
      return;
    }

    list.innerHTML = quotations
      .map((q) => {
        const total = Number(q.amount || 0);
        const paid = paidFor(q.ref);
        const balance = Math.max(0, total - paid);
        const deposit = total * 0.5;

        let status = "Awaiting Payment";
        let action = "";

        if (paid >= total) {
          status = "Fully Paid";
        } else if (paid >= deposit && paid > 0) {
          status = "Deposit Paid";
        } else {
          action = `
          <button class="payment-btn" data-pay="${escapeHTML(q.ref)}">
            Pay Deposit
          </button>
        `;
        }

        return `
        <tr>
          <td>${escapeHTML(q.event)}</td>
          <td>${escapeHTML(q.ref)}</td>
          <td>${money(total)}</td>
          <td class="amount-paid">${money(paid)}</td>
          <td class="amount-balance">${money(balance)}</td>
          <td>${escapeHTML(status)}</td>
          <td>${action}</td>
        </tr>
      `;
      })
      .join("");
  }

  //   function openPayment(ref) {
  //     selectedQuote = quotations.find(q => q.ref === ref);

  //     if (!selectedQuote) return;

  //     // const paid = paidFor(ref);
  //     // const deposit = Number(selectedQuote.amount) * 0.5;
  //     // const amountDue = Math.max(0, deposit - paid);
  //     // if (amountDue <= 0) return;

  //     const paid = paidFor(selectedQuote.ref);
  //     const total = Number(selectedQuote.amount);
  //     const deposit = total * 0.5;
  //     const balance = total - paid;

  //     const amount = Number(
  //     document.querySelector("#payment-amount").value
  //     );

  //     const minimumDue = Math.max(0, deposit - paid);

  //     if (!Number.isFinite(amount) || amount <= 0) {
  //     alert("Please enter a valid payment amount.");
  //     return;
  //     }

  //     if (amount < minimumDue) {
  //     alert(`Your payment must be at least ${money(minimumDue)}.`);
  //     return;
  //     }

  //     if (amount > balance) {
  //     alert(`You cannot pay more than your outstanding balance of ${money(balance)}.`);
  //     return;
  //     }

  //     document.querySelector("#payment-summary").innerHTML = `
  //       <strong>Event:</strong> ${escapeHTML(selectedQuote.event)}<br>
  //       <strong>Quotation:</strong> ${escapeHTML(selectedQuote.ref)}<br>
  //       <strong>Total Amount:</strong> ${money(selectedQuote.amount)}<br>
  //       <strong>Required Deposit:</strong> ${money(deposit)}<br>
  //       <strong>Amount Due Now:</strong> ${money(amountDue)}
  //     `;

  //     formSection.hidden = false;
  //     confirmation.hidden = true;
  //     paymentForm.reset();

  //     document.querySelector("#mobile-money-fields").hidden = true;
  //     document.querySelector("#bank-transfer-fields").hidden = true;

  //     formSection.scrollIntoView({ behavior: "smooth" });
  //   }

  function openPayment(ref) {
    selectedQuote = quotations.find((q) => q.ref === ref);

    if (!selectedQuote) return;

    const paid = paidFor(ref);
    const deposit = Number(selectedQuote.amount) * 0.5;
    const amountDue = Math.max(0, deposit - paid);

    if (amountDue <= 0) return;

    document.querySelector("#payment-summary").innerHTML = `
            <strong>Event:</strong> ${escapeHTML(selectedQuote.event)}<br>
            <strong>Quotation:</strong> ${escapeHTML(selectedQuote.ref)}<br>
            <strong>Total Amount:</strong> ${money(selectedQuote.amount)}<br>
            <strong>Required Deposit:</strong> ${money(deposit)}<br>
            <strong>Minimum Amount Due:</strong> ${money(amountDue)}
        `;

    formSection.hidden = false;
    confirmation.hidden = true;

    paymentForm.reset();

    document.querySelector("#mobile-money-fields").hidden = true;
    document.querySelector("#bank-transfer-fields").hidden = true;

    formSection.scrollIntoView({ behavior: "smooth" });
  }

  ///////////////////////////////////////////

  list.addEventListener("click", (event) => {
    const button = event.target.closest("[data-pay]");

    if (button) {
      openPayment(button.dataset.pay);
    }
  });

  const method = document.querySelector("#payment-method");
  const momoFields = document.querySelector("#mobile-money-fields");
  const bankFields = document.querySelector("#bank-transfer-fields");

  function setRequired(container, required) {
    container.querySelectorAll("input, select").forEach((field) => {
      field.required = required;
    });
  }

  method.addEventListener("change", () => {
    const isMomo = method.value === "mobile-money";
    const isBank = method.value === "bank-transfer";

    momoFields.hidden = !isMomo;
    bankFields.hidden = !isBank;

    setRequired(momoFields, isMomo);
    setRequired(bankFields, isBank);
  });

  document.querySelector("#cancel-payment").addEventListener("click", () => {
    formSection.hidden = true;
    selectedQuote = null;
  });

  paymentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!selectedQuote) return;

    const methodValue = method.value;

    if (!methodValue) {
      alert("Please select a payment method.");
      return;
    }

    // const paid = paidFor(selectedQuote.ref);
    // const deposit = Number(selectedQuote.amount) * 0.5;
    // const amount = Math.max(0, deposit - paid);

    // if (amount <= 0) return;

    const total = Number(selectedQuote.amount);
    const deposit = total * 0.5;
    const amount = Number(document.querySelector("#payment-amount").value);

    if (!Number.isFinite(amount) || amount <= 0) {
      alert("Please enter a valid payment amount.");
      return;
    }

    if (amount < deposit) {
      showPaymentError(
        `Payment rejected. You must pay at least the 50% deposit of ${money(total)}.`,
      );
      return;
    }

    if (amount > total) {
      showPaymentError(
        `Payment rejected. You cannot pay more than the total quotation amount of ${money(total)}.`,
      );
      return;
    }

    // if (amount < deposit) {
    // alert(`Payment rejected. You must pay at least the 50% deposit of ${money(deposit)}.`);
    // return;
    // }

    // if (amount > total) {
    // showPaymentError(
    //     `Payment rejected. You must pay at least the 50% deposit of ${money(deposit)}.`
    //     );
    // return;
    // }

    let details = {};

    if (methodValue === "mobile-money") {
      details = {
        network: document.querySelector("#momo-network").value,
        phone: document.querySelector("#momo-phone").value,
        accountName: document.querySelector("#momo-name").value,
      };
    } else {
      details = {
        bank: document.querySelector("#bank-name").value,
        accountName: document.querySelector("#bank-account-name").value,
        transactionReference: document.querySelector("#transaction-reference")
          .value,
      };
    }

    const payment = {
      id: "G6-P-" + Date.now(),
      quotationRef: selectedQuote.ref,
      bookingId: selectedQuote.bookingId,
      clientEmail: user.email,
      amount: amount,
      method: methodValue,
      details: details,
      date: new Date().toISOString().slice(0, 10),
      status: "simulated",
    };

    // Record the simulated payment
    payments.unshift(payment);
    localStorage.setItem("g6_payments", JSON.stringify(payments));

    // Confirm the associated booking for this demo
    const bookings = read("g6_bookings");

    const updatedBookings = bookings.map((booking) =>
      booking.id === selectedQuote.bookingId &&
      booking.clientEmail === user.email
        ? { ...booking, status: "confirmed" }
        : booking,
    );

    localStorage.setItem("g6_bookings", JSON.stringify(updatedBookings));

    formSection.hidden = true;
    confirmation.hidden = false;

    document.querySelector("#confirmation-details").innerHTML = `
      <strong>Payment Reference:</strong> ${escapeHTML(payment.id)}<br>
      <strong>Event:</strong> ${escapeHTML(selectedQuote.event)}<br>
      <strong>Amount Paid:</strong> ${money(amount)}<br>
      <strong>Payment Method:</strong> ${escapeHTML(methodValue)}<br>
      <strong>Date:</strong> ${payment.date}
    `;

    selectedQuote = null;
    render();

    confirmation.scrollIntoView({ behavior: "smooth" });
  });

  render();
})();
