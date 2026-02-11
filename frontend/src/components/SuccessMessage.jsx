const SuccessMessage = ({ message, onClose }) => {
  if (!message) return null;
  
  return (
    <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4 flex items-center justify-between">
      <span>{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="ml-4 text-green-700 hover:text-green-900"
        >
          ×
        </button>
      )}
    </div>
  );
};

export default SuccessMessage;
