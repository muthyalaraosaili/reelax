import { useState } from "react";
import Navbar from "./components/Navbar";
import BillingForm from "./components/BillingForm";
import OrderSummary from "./components/OrderSummary";
import WalletCard from "./components/WalletCard";
import CouponCard from "./components/CouponCard";
import PaymentModal from "./components/PaymentModal/index.jsx";
import "./index.css";

function App() {
  const [selectedCoupon, setSelectedCoupon] = useState("WELCOME20");
  const [paymentStatus, setPaymentStatus] = useState("");

  const subtotal = selectedCoupon === "ANNUAL50" ? 7999 : 14999;
  const discount = selectedCoupon === "ANNUAL50" ? 8000 : 0;
  const tax = 1079.64;
  const total = subtotal - discount + tax;

  const handlePayment = () => {
    setPaymentStatus("verifying");

    setTimeout(() => {
      setPaymentStatus("success");
    }, 2500);
  };

  return (
    <div className="app">
      <Navbar />

      <main className="page-container">
        <div className="back-link">← Back to plans</div>

        <div className="content-grid">
          <BillingForm />

          <aside className="right-section">
            <OrderSummary />

            <WalletCard />

            <CouponCard
              selectedCoupon={selectedCoupon}
              setSelectedCoupon={setSelectedCoupon}
            />

            <div className="total-card">
              <div className="summary-row">
                <span>Subtotal</span>
                <strong>₹{subtotal.toLocaleString("en-IN")}.00</strong>
              </div>

              {selectedCoupon === "ANNUAL50" && (
                <div className="summary-row discount">
                  <span>Coupon Discount (ANNUAL50)</span>
                  <strong>-₹{discount.toLocaleString("en-IN")}.00</strong>
                </div>
              )}

              <div className="summary-row">
                <span>Tax (18% GST)</span>
                <strong>₹{tax.toLocaleString("en-IN")}</strong>
              </div>

              <div className="final-total">
                <span>Total due today</span>
                <strong>₹{total.toLocaleString("en-IN")}</strong>
              </div>

              <button className="payment-btn" onClick={handlePayment}>
                Proceed to Payment
              </button>
            </div>
          </aside>
        </div>
      </main>

      {paymentStatus && (
        <PaymentModal
          status={paymentStatus}
          total={total}
          onClose={() => setPaymentStatus("")}
        />
      )}
    </div>
  );
}

export default App;