import { Tag } from "lucide-react";
import "./index.css";

function CouponCard({ selectedCoupon, setSelectedCoupon }) {
  return (
    <section className="coupon-card">
      <div className="coupon-header">
        <div>
          <Tag size={20} />
          <h3>Apply Coupon</h3>
        </div>
        <span>⌃</span>
      </div>

      <div className="coupon-input-row">
        <input placeholder="Enter coupon code" />
        <button>Apply</button>
      </div>

      <div
        className={
          selectedCoupon === "WELCOME20"
            ? "coupon-option active"
            : "coupon-option"
        }
        onClick={() => setSelectedCoupon("WELCOME20")}
      >
        <span className="circle">
          {selectedCoupon === "WELCOME20" ? "✓" : ""}
        </span>

        <div>
          <strong>WELCOME20</strong>
          <p>20% off on your first month</p>
        </div>
      </div>

      <div
        className={
          selectedCoupon === "ANNUAL50"
            ? "coupon-option active"
            : "coupon-option"
        }
        onClick={() => setSelectedCoupon("ANNUAL50")}
      >
        <span className="circle">
          {selectedCoupon === "ANNUAL50" ? "✓" : ""}
        </span>

        <div>
          <strong>ANNUAL50</strong>
          <p>50% off on annual plans</p>
        </div>
      </div>
    </section>
  );
}

export default CouponCard;