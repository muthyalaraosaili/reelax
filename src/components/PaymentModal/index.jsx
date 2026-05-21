import "./index.css";

function PaymentModal({ status, total, onClose }) {
  return (
    <div className="modal-overlay">

      {status === "verifying" && (
        <div className="payment-modal">

          <div className="loader"></div>

          <h2>Verifying Your Transaction</h2>

          <p>
            Double checking balance credentials and processing
            your payment securely...
          </p>

        </div>
      )}

      {status === "success" && (
        <div className="payment-modal">

          <div className="success-icon">
            ✓
          </div>

          <h1>Payment Successful!</h1>

          <p className="success-text">
            Welcome aboard the Startup plan
          </p>

          <div className="receipt">

            <div className="receipt-item">
              <span>Amount Paid</span>
              <h3>
                ₹{total.toLocaleString("en-IN")}
              </h3>
            </div>

            <div className="receipt-item">
              <span>Transaction ID</span>
              <h3>TXN5411331921</h3>
            </div>

            <div className="receipt-item">
              <span>Date</span>
              <h3>21 May 2026</h3>
            </div>

          </div>

          <div className="button-group">

            <button
              className="print-btn"
              onClick={() => window.print()}
            >
              Print Receipt
            </button>

            <button
              className="dashboard-btn"
              onClick={onClose}
            >
              Go Dashboard
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default PaymentModal;