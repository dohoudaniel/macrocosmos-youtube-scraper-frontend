
/**
 * A loading spinner component to show during API requests
 * 
 * @returns {JSX.Element} Animated spinner element
 */
const Spinner = () => {
  return (
    <div className="flex justify-center items-center p-4" aria-busy="true" aria-label="Loading">
      <div className="h-8 w-8 rounded-full border-4 border-[#C2B8BE] border-t-[#E34C4E] animate-spin"></div>
    </div>
  );
};

export default Spinner;
