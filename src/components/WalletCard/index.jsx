import { Wallet } from "lucide-react";
import "./index.css";

function WalletCard() {
  return (
    <section className="wallet-card">
      <div className="wallet-left">
        <div className="wallet-icon">
          <Wallet size={22} />
        </div>

        <div>
          <h3>Wallet Balance</h3>
          <p>₹500.00 available</p>
        </div>
      </div>

      <button>Remove</button>
    </section>
  );
}

export default WalletCard;