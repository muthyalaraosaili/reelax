import "./index.css";

function OrderSummary() {
  return (
    <section className="order-card">
      <h2>Order Summary</h2>

      <div className="plan-box">
        <div>
          <span className="selected-plan">SELECTED PLAN</span>
          <h3>Startup</h3>
          <p>ⓘ Includes 5,000 credits/mo.</p>
        </div>

        <div className="price">
          <strong>₹4,999</strong>
          <span>/month</span>
        </div>
      </div>

      <button className="growth-btn">✦ Upgrade to Growth Plan</button>
    </section>
  );
}

export default OrderSummary;