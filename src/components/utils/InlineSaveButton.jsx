import { useState } from 'react';

const InlineSaveButton = ({ onConfirm }) => {
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await onConfirm(); // Await async save
    } finally {
      setLoading(false);
      setConfirming(false); // Reset state
    }
  };

  return (
    <div className="flex gap-2">
      {!confirming ? (
        <button
          onClick={() => setConfirming(true)}
          className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-alt"
        >
          Save
        </button>
      ) : (
        <>
          <button
            onClick={handleConfirm}
            disabled={loading}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 flex items-center justify-center min-w-[100px]"
          >
            {loading ? (
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                />
              </svg>
            ) : (
              'Confirm'
            )}
          </button>

          <button
            name="cancel"
            onClick={() => setConfirming(false)}
            disabled={loading}
            className="bg-gray-300 dark:bg-gray-700 text-black dark:text-white px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
        </>
      )}
    </div>
  );
};

export default InlineSaveButton;
