import "./Tabs.css";

function Tabs({ activeTab, setActiveTab }) {
 const items = ["Breakfast", "Lunch", "Dinner", "Dessert"];

  return (
    <div className="tabs">
      {items.map((item) => (
        <button
          key={item}
          className={item === activeTab ? "tab tab-active" : "tab"}
          onClick={() => setActiveTab(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export default Tabs;