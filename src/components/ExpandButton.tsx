import ExpandIcon from "../assets/icons/expand-icon.svg";

function ExpandButton() {
  return (
    <div className="p-1.5 rounded-lg bg-white shadow-xs">
      <img src={ExpandIcon} className="size-4" alt="expand-icon" />
    </div>
  );
}

export default ExpandButton;
