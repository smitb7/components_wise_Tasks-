const FeedbackModal = ({ close }) => {
    return (
      <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
  
        <div className="bg-white p-5 rounded-xl w-80">
          <h2 className="font-bold mb-3">
            Admin Feedback
          </h2>
  
          <textarea
            className="w-full border p-2 mb-3"
            placeholder="Write feedback..."
          />
  
          <div className="flex justify-end gap-2">
            <button onClick={close}>Cancel</button>
            <button className="bg-blue-500 text-white px-3 py-1">
              Submit
            </button>
          </div>
        </div>
  
      </div>
    );
  };
  
  export default FeedbackModal;