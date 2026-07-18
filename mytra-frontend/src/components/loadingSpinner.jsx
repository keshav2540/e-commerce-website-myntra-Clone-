import "../index.css";
import "bootstrap/dist/css/bootstrap.min.css";
const LoadingSpinner = () => {
  return (
    <div className='d-flex justify-content-center'>
      <div
        className='spinner-border load'
        role='status'
        style={{ width: "4rem", height: "4rem" }}
      >
        <span className='visually-hidden'>Loading...</span>
      </div>
    </div>
  );
};
export default LoadingSpinner;
