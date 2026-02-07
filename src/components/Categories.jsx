import '../style/category.css'

export default function Categories(){ 
    const cats = [ { name:'Veg Pickles', img:'https://static.openplot.com/Marvin_Ruchulu_Veg%20Combo%20.webp' },
         { name:'Non Veg Pickles', img:'https://static.openplot.com/Marvin_Ruchulu_Non%20Veg%20images.webp' }, 
         { name:'Sweets', img:'https://static.openplot.com/Marvin_Ruchulu_Sweets.webp' }, 
         { name:'Snacks', img:'https://static.openplot.com/Marvin_Ruchulu_Snacks%20.webp' }, 
         { name:'Spices', img:'https://static.openplot.com/Marvin_Ruchulu_Spices.webp' }, 
         { name:'Podis', img:'https://static.openplot.com/Marvin_Ruchulu_Podis.webp' } ,
         { name:'Combo', img:'https://static.openplot.com/Marvin_Ruchulu_download%20(2).jpeg' } ]

  return (
    <div className="category-section">
    <div className="container mt-4"> 
        <div className="text-center mb-4">
    <h2 className="fw-bold">Explore Our Categories</h2>

    <p className="text-muted">
      From spicy pickles to sweet treats and savory snacks, explore our handcrafted collections <br /> 
      made with authentic recipes and pure ingredients.
    </p>
  </div>
      <div className="row">

        {/* First 6 items */}
        {cats.slice(0, 6).map((c, i) => (
          <div className="col-md-2" key={i}>
            <div className="card text-center border-0">
                <a href={`/${c.name.toLocaleLowerCase()}`}>
                <img src={c.img} className="card-img-top cat-img" />
                </a>
              
              <div className="card-body">
                <a href={`/${c.name.toLocaleLowerCase()}`}className="text-dark text-decoration-none">{c.name}</a>
              </div>
            </div>
          </div>
        ))}

        {/* Last item centered */}
        <div className="col-12 d-flex justify-content-center mt-3">
          <div className="col-md-2">
            <div className="card text-center border-0">
                <a href={`/${cats[6].name.toLocaleLowerCase()}`}>
                <img src={cats[6].img} className="card-img-top cat-img" />
                </a>
              
              <div className="card-body">
                <a href={`/${cats[6].name.toLocaleLowerCase()}`} className="text-dark text-decoration-none">{cats[6].name}</a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
    </div>
  );
}

