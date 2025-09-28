import { Ellipsis } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function DropdownMenu() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  function toggleModal() {
    setIsModalOpen(!isModalOpen);
  }

  function closeModal() {
    setIsModalOpen(false);
  }

  // Close modal when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        closeModal();
      }
    }

    if (isModalOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isModalOpen]);

  // Close modal on escape key
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeModal();
      }
    }

    if (isModalOpen) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isModalOpen]);

  function handleManageDocuments() {
    // some logic ...
    closeModal();
  }

  function handleShowDetails() {
    //some logic ...
    closeModal();
  }

  return (
    <div className="inline-block relative">
      <button
        ref={buttonRef}
        onClick={toggleModal}
        className="p-2 bg-neutral-100 text-blue-400 rounded-lg hover:bg-blue-400 hover:text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
        aria-expanded={isModalOpen}
        aria-haspopup="true"
      >
        <Ellipsis size={16} />
      </button>

      {/* Dropdown menu */}
      {isModalOpen && (
        <div
          className="w-48 absolute mt-2 right-0 bg-white rounded-lg p-1 shadow-lg border border-gray-200 z-50"
          ref={modalRef}
          role="menu"
        >
          <ul className="space-y-1">
            <DropdownItem action={handleManageDocuments}>
              Manage documents
            </DropdownItem>
            <DropdownItem action={handleShowDetails}>Show details</DropdownItem>
          </ul>
        </div>
      )}
    </div>
  );
}

function DropdownItem({
  children,
  action = () => {},
}: {
  children: React.ReactNode;
  action?: () => void;
}) {
  return (
    <li
      onClick={action}
      className="text-sm rounded-md text-gray-700 font-medium px-3 py-2 hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition-colors duration-150"
      role="menuitem"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          action();
        }
      }}
    >
      {children}
    </li>
  );
}
