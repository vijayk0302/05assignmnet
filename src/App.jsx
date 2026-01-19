import useFetch from './useFetch';
import './App.css';
import Product from './Product';

function App() {
  const { data, loading, error } = useFetch(
    "https://api.escuelajs.co/api/v1/products"
  );

  if (loading) {
    return <div className='load'><h2>Loading....</h2></div>;
  }

  if (error) {
    return <div className='load'><h2>no connection</h2></div>;
  }

  return (
    <>
    <div>
      <h1 className='heading'>Photo</h1>
    </div>
        <div className='container'>
      {data.map((e) => (
          <div key={e.id} className="card">
            <Product data={e} />
          </div>
      ))}
      </div>
    </>
  );
}

export default App;
