import "./Tabs.css";

function Tabs({ activeTab, setActiveTab }) {
 const items = ["Breakfast", "Lunch", "Dinner", "Dessert"];

  return (
    <div className="tabs">
      {items.map((item) => (
        <button
          key={item}
          className={`tab ${item === activeTab ? "tab-active" : ""}`}
          onClick={() => setActiveTab(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export default Tabs;
