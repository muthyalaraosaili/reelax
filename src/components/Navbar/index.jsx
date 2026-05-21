import { Search, Bell, Menu } from "lucide-react";
import "./index.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="search-box">
        <Search size={20} />
        <input placeholder="Find influencers to collaborate with" />
      </div>

      <div className="nav-actions">
        <button className="upgrade-btn">✦ Upgrade</button>
        <button className="campaign-btn">+ Create Campaign</button>
        <Bell size={22} className="bell-icon" />
        <div className="avatar">AP</div>
        <Menu size={24} />
      </div>
    </header>
  );
}

export default Navbar;