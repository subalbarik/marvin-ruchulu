import Topbar from "./components/Topbar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Products from "./components/Products";
import Footer from "./components/Footer";
import VegProducts from "./components/VegProducts";
import Podis from "./components/Podis";
import Snacks from "./components/Snacks";
import Sweets from "./components/Sweets";
import Homemade from "./components/Homemade"
import Review from "./components/Review"
import Service from "./components/Service"
import "./App.css"

function App() {
  return (
    <>
      <div className="fixed-top">
        <Topbar />
        <Navbar />
      </div>
      <div id="home"><Hero /></div>
      <div id="pickles"><Categories /></div>
      
      <Products 
        title="Most Loved Homemade Veg Pickles"
        desc="From tangy mango to spicy garlic, savor the bold and authentic taste of homemade veg pickles crafted with love and tradition."
      />

    <div id="spices">
      <VegProducts 
        title="Top Selling Non Veg Pickles"
        desc="Enjoy our best selling non veg pickles, made with tender meats and bold spices. From chicken to prawn and mutton, each jar delivers rich, authentic flavors — just like homemade."
      />
      </div>
      <div id="podis"><Podis
        title="Best Selling Traditional Podis"
        desc="Delight in the bold and aromatic flavors of our signature podis, expertly blended to add a touch of tradition and irresistible taste to every meal."
      /></div>
      <div id="snacks"><Snacks 
        title="Popular Regional Snacks You’ll Love"
        desc="From crunchy murukkus to spicy mixture, explore our most loved snacks made with authentic flavors and time-tested recipes."
      /></div>
      <div id="sweets"><Sweets 
        title="Top Selling Sweets"
        desc="Enjoy the delicious taste of our signature sweets, carefully made to bring together traditional flavors and irresistible sweetness in every bite."
      /></div>
      <div id="combos">
        <Homemade  title="Top Quality Homemade Spices"
      desc="Add rich flavor to your cooking with our aromatic masalas, ground fresh using traditional methods and authentic regional spices." />
      </div>
      
      <Review/>
      <Service/>
      <Footer />
    </>
  );
}

export default App;
