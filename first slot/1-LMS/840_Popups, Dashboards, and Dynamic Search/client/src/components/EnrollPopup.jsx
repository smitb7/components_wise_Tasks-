const EnrollPopup = ({ course, onClose, onConfirm }) => {
    return (
      <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
        <div className="bg-white p-5 rounded w-80">
          <h2 className="font-bold mb-2">{course.title}</h2>
          <p>₹{course.price}</p>
  
          <div className="flex justify-end gap-2 mt-3">
            <button onClick={onClose}>Cancel</button>
            <button
              onClick={onConfirm}
              className="bg-green-500 text-white px-3 py-1"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  export default EnrollPopup;