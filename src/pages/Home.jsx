import johnGarand from '../assets/john_garand.jpg'
import { Link } from 'react-router-dom';


function HomePage() {

    return (
    <>
      <div className="row mt-5">
        <div className="col">
          <img src={johnGarand} alt="John Garand" />
        </div>
      </div>
      <div className="row mt-4">
        <div className="col">
          <Link className="btn btn-primary" to="/serial-number-data">Serial Number Parts Data</Link>
        </div>
      </div>
      <div className="row mt-4 mb-4">
        <div className="col">
          <Link className="btn btn-primary" to="/videos">Videos</Link>
        </div>
      </div>
    </>
  )
}
export default HomePage;