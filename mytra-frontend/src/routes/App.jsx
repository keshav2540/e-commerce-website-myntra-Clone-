import Header from '../components/Header';
import Footer from '../components/Footer';
import {Outlet} from 'react-router-dom';
import FetchItems from '../components/fetchItems';
import LoadingSpinner from '../components/loadingSpinner';
import { useSelector } from 'react-redux';

function App() {
  const fetchStatus = useSelector((store) => store.fetchStatus);
  return (
    <>
      <Header />
      <FetchItems></FetchItems>
      {fetchStatus.currentlyFeching ? <LoadingSpinner/>: <Outlet />} 
      <Footer />
    </>
  );
}

export default App;
