
import one from "../asserts/images/one.jpg";
import two from "../asserts/images/two.jpg";
import three from "../asserts/images/three.jpg";


// Product Component
function Products() {
  return (
    <div className="products">
      <div className="box">
        <img src={one} alt="Fogg Perfume" />
        <p>Fogg Wood Extreme, Eau De Parfum, Long-lasting Perfume, 100ml</p>
      </div>

      <div className="box">
        <img src={two} alt="Villain Perfume" />
        <p>Fogg Wood Extreme, Eau De Parfum, Long-lasting Perfume, 100ml</p>
      </div>

      <div className="box">
        <img src={three} alt="Designer Club Perfume" />
        <p>
          Designer Club-Be Spoke by Perfume Lounge Men's Perfume | Premium Long
          Lasting Perfume
        </p>
      </div>
    </div>
  );
}

export default Products