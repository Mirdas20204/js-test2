  import React from 'react';
  import './Home.css';
  import { Link, useNavigate } from 'react-router-dom';
  import img1 from '../assets/HP 255 g8.jpg';
  import img2 from '../assets/iphone 16 pro max.jpeg';
  import img3 from '../assets/Iphone 15.jpeg';
  import img4 from '../assets/image 196.svg'
  import img5 from '../assets/image 198.svg';
  import img6 from '../assets/скидки.webp';
  import img7 from '../assets/доставка.png';
  import { translations, LanguageSwitcher, useLang } from '../lang';

  const Header = ({ onSearch }) => {
    const { lang, setLang } = useLang();
    return (
      <header>
        <div className="top-header">
          <div className="logo">
            Dily.ru
          </div>
          <nav className="main-nav">
            <a href="/">{translations[lang].main}</a>
            <Link to="/catalog" style={{ textDecoration: "none", color: "inherit" }}>{translations[lang].catalog}</Link>
            <Link to="/discounts" style={{ textDecoration: "none", color: "inherit" }}>{translations[lang].discounts}</Link>
            <Link to="/delivery" style={{ textDecoration: "none", color: "inherit" }}>{translations[lang].delivery}</Link>
            <Link to="/contacts" style={{ textDecoration: "none", color: "inherit" }}>{translations[lang].contacts}</Link>
            <Link to="/types" style={{ textDecoration: "none", color: "inherit" }}>{translations[lang].repair}</Link>
          </nav>
          <div className="user-actions">
            <Link to="/blog" style={{ color: '#00b956', fontWeight: 'bold', textDecoration: 'none' }}>
              {translations[lang].cart}
            </Link>
          </div>
          <LanguageSwitcher lang={lang} setLang={setLang} />
        </div>
        <div className="search-bar">
          <input
            type="text"
            className="search-input"
            placeholder={translations[lang].searchPlaceholder}
            onChange={e => onSearch(e.target.value)}
          />
          <button className="search-btn">{translations[lang].searchBtn}</button>
        </div>
      </header>
    );
  };

  const PromoBanner = ({ title, text, image, bgColor, onClick }) => (
    <div
      onClick={onClick}
      style={{
        background: bgColor,
        color: '#fff',
        borderRadius: 12,
        padding: 24,
        margin: 8,
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        cursor: onClick ? "pointer" : "default"
      }}
    >
      <img src={image} alt="" style={{ width: 60, height: 60, borderRadius: 8, background: '#fff' }} />
      <div>
        <div style={{ fontWeight: 700, fontSize: 18 }}>{title}</div>
        <div style={{ fontSize: 15 }}>{text}</div>
      </div>
    </div>
  );

  const HeroBanner = ({ lang }) => {
    const navigate = useNavigate();
    return (
      <section className="hero-banner">
        <div className="hero-content">
          <h2>{translations[lang].heroTitle.split('\n').map((line, i) => <span key={i}>{line}<br /></span>)}</h2>
          <p>{translations[lang].heroDesc}</p>
          <button className="hero-btn" onClick={() => navigate("/discounts")}>{translations[lang].heroBtn}</button>
        </div>
      </section>
    );
  };

  const CategoryNav = ({ selectedCategory, setSelectedCategory, lang }) => {
    const categories = [
      translations[lang].all,
      translations[lang].smartphones,
      translations[lang].tablets,
      translations[lang].laptops
    ];
    return (
      <nav className="category-nav">
        {categories.map((category, index) => (
          <button
            key={index}
            onClick={() => setSelectedCategory(category)}
            style={{
              background: selectedCategory === category ? '#00b956' : '#f3f3f3',
              color: selectedCategory === category ? '#fff' : '#23223A',
              border: 'none',
              borderRadius: 20,
              padding: '8px 18px',
              fontSize: 15,
              cursor: 'pointer',
              marginRight: 8
            }}
          >
            {category}
          </button>
        ))}
      </nav>
    );
  };

  const ProductCard = ({ product, lang }) => {
    const navigate = useNavigate();

    const handleBuy = () => {
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      cart.push(product);
      localStorage.setItem('cart', JSON.stringify(cart));
      navigate('/blog');
    };

    const fallbackImage = "https://via.placeholder.com/100";
    return (
      <div className="product-card">
        <div className="product-image">
          <img src={product.image || fallbackImage} alt={product.title} />
        </div>
        <h3 className="product-title">{product.title}</h3>
        <div className="product-price">
          {product.originalPrice && (
            <span className="original-price">{product.originalPrice}</span>
          )}
          <span>{product.price}</span>
          {product.discount && (
            <span className="discount">{product.discount}</span>
          )}
        </div>
        <button className="hero-btn" style={{ marginTop: 12 }} onClick={handleBuy}>
          {translations[lang].buy}
        </button>
      </div>
    );
  };

  const ProductSection = ({ title, products, type, lang }) => (
    <section className="product-section">
      <div className="section-header">
        <h2>{title}</h2>
        {type === "redmi" && (
          <Link to="/characterr" className="view-all" style={{ color: "#00b956", textDecoration: "none" }}>
            {translations[lang].viewRedmi}
          </Link>
        )}
        {type === "hp" && (
          <Link to="/characterrhp" className="view-all" style={{ color: "#00b956", textDecoration: "none" }}>
            {translations[lang].viewHP}
          </Link>
        )}
        {type === "iphone" && (
          <Link to="/characterriphone" className="view-all" style={{ color: "#00b956", textDecoration: "none" }}>
            {translations[lang].viewIphone}
          </Link>
        )}
        {type === "tablet" && (
          <Link to="/charactertablet" className="view-all" style={{ color: "#00b956", textDecoration: "none" }}>
            {translations[lang].viewTablet}
          </Link>
        )}
      </div>
      <div className="product-grid">
        {products.map((product, index) => (
          <ProductCard key={index} product={product} lang={lang} />
        ))}
      </div>
    </section>
  );

  const BrandSection = ({ lang }) => (
    <section className="brand-section">
      <div className="section-header">
        <h2>{translations[lang].popularBrands}</h2>
      </div>
      <div className="brand-grid">
        <div className="brand-item">
          <a href="https://support.apple.com/ru-ru" target="_blank" rel="noopener noreferrer">
            <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" alt="Apple" style={{ width: 90, height: 50, objectFit: "contain" }} />
          </a>
        </div>
        <div className="brand-item">
          <a href="https://www.android.com/intl/ru_ru/phones/" target="_blank" rel="noopener noreferrer">
            <img src="https://upload.wikimedia.org/wikipedia/commons/d/d7/Android_robot.svg" alt="Android" style={{ width: 90, height: 50, objectFit: "contain" }} />
          </a>
        </div>
        <div className="brand-item">
          <a href="https://samsungstore.kg/ru/mobilnye_ustroystva/smartfony/smartfons" target="_blank" rel="noopener noreferrer">
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg" alt="Samsung" style={{ width: 90, height: 50, objectFit: "contain" }} />
          </a>
        </div>
        <div className="brand-item">
          <a href="https://www.sulpak.kg/f/smartfoniy/bishkek/1056_732" target="_blank" rel="noopener noreferrer">
          <img src="https://yt3.googleusercontent.com/mNoyU02Jzx-ePxm5X960RcyXDGKBdRMFAMl1jsRRZ3hqUlJ7i0uftj1w0wwoHyMMGXajHVJv6g=s900-c-k-c0x00ffffff-no-rj" alt="Honor" style={{ width: 90, height: 50, objectFit: "contain" }} />
          </a>
        </div>
        <div className="brand-item">
          <a href="https://softech.kg/smartfon-sony-xperia-pro-i-12512-eu/" target="_blank" rel="noopener noreferrer">
          <img src="https://zg-brand.ru/upload/images/sony-logo.jpg" alt="Sony" style={{ width: 90, height: 50, objectFit: "contain" }} />
          </a>
        </div>
      </div>
    </section>
  );

  const FeaturesSection = ({ features, lang }) => (
    <section className="features-section">
      {features.map((feature, index) => (
        feature.title === "Отзывы" || feature.title === "Reviews" ? (
          <Link
            to="/reviews"
            key={index}
            style={{
              textDecoration: "none",
              color: "inherit"
            }}
          >
            <div className="feature-item">
              <div className="feature-icon">{feature.icon}</div>
              <div className="feature-title">{translations[lang].reviews}</div>
            </div>
          </Link>
        ) : (
          <div className="feature-item" key={index}>
            <div className="feature-icon">{feature.icon}</div>
            <div className="feature-title">{feature.title}</div>
          </div>
        )
      ))}
    </section>
  );

  const Newsletter = ({ lang }) => (
    <section className="newsletter">
      <div>
        <h3>{translations[lang].newsletterTitle}</h3>
        <p>{translations[lang].newsletterDesc}</p>
      </div>
      <div className="newsletter-form">
        <input type="email" className="newsletter-input" placeholder={translations[lang].subscribeEmail} />
        <button className="newsletter-btn">{translations[lang].newsletterBtn}</button>
      </div>
    </section>
  );

  const Footer = ({ lang }) => (
    <footer>
      <div className="footer-grid">
        <div className="footer-column">
          <h4>{translations[lang].board}</h4>
          <ul>
            <li>
              <Link to="/advertisements" style={{ color: "inherit", textDecoration: "none" }}>
                {translations[lang].ads}
              </Link>
            </li>
            <li>
              <Link to="/shops" style={{ color: "inherit", textDecoration: "none" }}>{translations[lang].shops}</Link>
            </li>
            <li>
              <a
                href="https://blago.ru"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "inherit", textDecoration: "none" }}
              >
                {translations[lang].charity}
              </a>
            </li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>{translations[lang].service}</h4>
          <ul>
            <link to="/Types" style={{ color: "inherit", textDecoration: "none" }}>
            </link>
            <li>
              <Link to="/delivery" style={{ color: "inherit", textDecoration: "none" }}>
                {translations[lang].serviceAddresses}
              </Link>
            </li>
          </ul>
        </div>
        <div className='footer-column'>
          <h4>{translations[lang].shop}</h4>
          <ul>
            <li>
              <Link to="/catalog" style={{ color: "inherit", textDecoration: "none" }}>
                {translations[lang].catalogGoods}
              </Link>
            </li>
            <li>
              <Link to="/delivery" style={{ color: "inherit", textDecoration: "none" }}>
                {translations[lang].deliveryPayment}
              </Link>
            </li>
            <li>
              <Link to="/gmaill" style={{ color: "inherit", textDecoration: "none" }}>
                {translations[lang].basket}
              </Link>
            </li>
            <li>
              <Link to="/contacts" style={{ color: "inherit", textDecoration: "none" }}>
                {translations[lang].contacts}
              </Link>
            </li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>{translations[lang].contactsTitle}</h4>
          <ul>
            <li>{translations[lang].phone}</li>
            <li>{translations[lang].email}</li>
            <li>{translations[lang].address}</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div>{translations[lang].copyright}</div>
        <div className="social-links">
          <a href="https://vk.com/wall-156210891_139409" target="_blank" rel="noopener noreferrer">VK</a>
          <a href="https://t.me/s/Store77Shop?before=290" target="_blank" rel="noopener noreferrer">Telegram</a>
          <a href="https://web.whatsapp.com/" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
      </div>
    </footer>
  );

  const Home = () => {
    const bestsellerProducts = [
        { title: "Xiaomi Redmi 9 зеленый",
        image: require("../assets/image 23.svg").default, 
        price: "10 000сом",
          originalPrice: "12 690сом", 
          discount: "-21%" 
        },
        { title: "Xiaomi Redmi 9 зеленый",
        image: require("../assets/image 23.svg").default, 
        price: "10 000сом",
          originalPrice: "12 690сом", 
          discount: "-21%" 
        },
        { title: "Xiaomi Redmi 9 зеленый",
        image: require("../assets/image 23.svg").default, 
        price: "10 000сом",
          originalPrice: "12 690сом", 
          discount: "-21%" 
        },
        { title: "Xiaomi Redmi 9 зеленый",
        image: require("../assets/image 23.svg").default, 
        price: "10 000сом",
          originalPrice: "12 690сом", 
          discount: "-21%" 
        },
        { title: "Xiaomi Redmi 9 зеленый",
        image: require("../assets/image 23.svg").default, 
        price: "10 000сом",
          originalPrice: "12 690сом", 
          discount: "-21%" 
        },
    ];

    const tabletProducts = [
          { title: "tablet",
        image: require("../assets/Frame 78.svg").default, 
        price: "20 000сом ",
          originalPrice: "25 000сом", 
          discount: "-20%" 
        },
          { title: "tablet",
        image: require("../assets/Frame 78.svg").default, 
        price: "20 000сом ",
          originalPrice: "25 000сом", 
          discount: "-20%" 
        },
          { title: "tablet",
        image: require("../assets/Frame 78.svg").default, 
        price: "20 000сом ",
          originalPrice: "25 000сом", 
          discount: "-20%" 
        },
          { title: "tablet",
        image: require("../assets/Frame 78.svg").default, 
        price: "20 000сом ",
          originalPrice: "25 000сом", 
          discount: "-20%" 
        },
          { title: "tablet",
        image: require("../assets/Frame 78.svg").default, 
        price: "20 000сом ",
          originalPrice: "25 000сом", 
          discount: "-20%" 
        },
      ];

        const newProducts = [
      { 
        title: "HP 255 G8",
        image: img1,
        price: "40 050сом",
        originalPrice: "45 000сом",
        discount: "-11%"
      },
      { 
        title: "HP 255 G8",
        image: img1,
        price: "40 050сом",
        originalPrice: "45 000сом",
        discount: "-11%"
      },
      { 
        title: "HP 255 G8",
        image: img1,
        price: "40 050сом",
        originalPrice: "45 000сом",
        discount: "-11%"
      },
      { 
        title: "HP 255 G8",
        image: img1,
        price: "40 050сом",
        originalPrice: "45 000сом",
        discount: "-11%"
      },
      { 
        title: "HP 255 G8",
        image: img1,
        price: "40 050сом",
        originalPrice: "45 000сом",
        discount: "-11%"
      },
    ];
    const newIPhoneProducts = [
    {
      title: "iPhone 15 128GB Черный",
      image: img3,
      price: "49 500сом",
      originalPrice: "55 000сом",
      discount: "-10%"
    },
    {
      title: "iPhone 15 128GB Черный",
      image: img3,
      price: "49 500сом",
      originalPrice: "55 000сом",
      discount: "-10%"
    },
    {
      title: "iPhone 15 128GB Черный",
      image: img3,
      price: "49 500сом",
      originalPrice: "55 000сом",
      discount: "-10%"
    },
      {
      title: "iPhone 15 128GB Черный",
      image: img3,
      price: "49 500сом",
      originalPrice: "55 000сом",
      discount: "-10%"
    },
    {
      title: "iPhone 15 128GB Черный",
      image: img3,
      price: "49 500сом",
      originalPrice: "55 000сом",
      discount: "-10%"
    },

        ];

    const popularSmartphones = [
    {
      title: "iPhone 16 Pro Max",
      image: img2,
      price: "100 600сом",
      originalPrice: "128 990сом",
      discount: "-22%"
    },
    {
      title: "iPhone 16 Pro Max",
      image: img2,
      price: "100 600сом",
      originalPrice: "128 990сом",
      discount: "-22%"
    },
    {
      title: "iPhone 16 Pro Max",
      image: img2,
      price: "100 600сом",
      originalPrice: "128 990сом",
      discount: "-22%"
    },
    {
      title: "iPhone 16 Pro Max",
      image: img2,
      price: "100 600сом",
      originalPrice: "128 990сом",
      discount: "-22%"
    },
    {
      title: "iPhone 16 Pro Max",
      image: img2,
      price: "100 600сом",
      originalPrice: "128 990сом",
      discount: "-22%"
    },
  ];

  const popularSmartphonesIports = [
    {
      title: "iports",
      image: img4,
      price: "99 990",
      originalPrice: "109 990",
      discount: "-9%"
    },
    {
      title: "iports",
      image: img4,
      price: "99 990",
      originalPrice: "109 990",
      discount: "-9%"
    },
    {
      title: "iports",
      image: img4,
      price: "99 990",
      originalPrice: "109 990",
      discount: "-9%"
    },
    {
      title: "iports",
      image: img4,
      price: "99 990",
      originalPrice: "109 990",
      discount: "-9%"
    },
    {
      title: "iports",
      image: img4,
      price: "99 990",
      originalPrice: "109 990",
      discount: "-9%"
    },
  ];
      
    const brands = [
            { title: "apple",
        image: require("../assets/image 102.svg").default, 
        price: "99 990",
          originalPrice: "109 990", 
          discount: "-9%" 
        },    
            { title: "samsung",
        image: require("../assets/image 103.svg").default, 
        price: "99 990",
          originalPrice: "109 990", 
          discount: "-9%" 
        },    
            { title: "redmi",
        image: require("../assets/image 103.svg").default, 
        price: "99 990",
          originalPrice: "109 990", 
          discount: "-9%" 
        }, 
            { title: "honor",
        image: require("../assets/image 103.svg").default, 
        price: "99 990",
          originalPrice: "109 990", 
          discount: "-9%" 
        }, 
            { title: "sony",
        image: require("../assets/image 103.svg").default, 
        price: "99 990",
          originalPrice: "109 990", 
          discount: "-9%" 
        }, 
            { title: "tefal",
        image: require("../assets/image 103.svg").default, 
        price: "99 990",
          originalPrice: "109 990", 
          discount: "-9%" 
        },   
      ];

      

    const features = [
      { title: "Отзывы", icon: "★" }, 
    ];

    const [selectedCategory, setSelectedCategory] = React.useState('Все');
    const [search, setSearch] = React.useState("");
    const { lang, setLang } = useLang();


    const categoryMap = {
      [translations[lang].all]: [
        ...bestsellerProducts,
        ...tabletProducts,
        ...newProducts,
        ...newIPhoneProducts,
        ...popularSmartphones
      ],
      [translations[lang].smartphones]: bestsellerProducts,
      [translations[lang].tablets]: tabletProducts,
      [translations[lang].laptops]: [], 
    };

    let productsToShow = categoryMap[selectedCategory] || [];

    const filteredProducts = search
      ? productsToShow.filter(
          p => p.title && p.title.toLowerCase().startsWith(search.toLowerCase())
        )
      : productsToShow;

    const navigate = useNavigate();

    return (
      <div className="App">
        <Header onSearch={setSearch} />
        <main>
          <HeroBanner lang={lang} />
          <CategoryNav selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} lang={lang} />
          <div style={{ marginTop: 40 }}>
            {filteredProducts.length === 0 && search ? (
              <div style={{ color: "#bdbdbd", fontSize: 22, textAlign: "center", margin: "40px 0" }}>
                {translations[lang].noProduct}
              </div>
            ) : (
              <ProductSection
                title={selectedCategory}
                products={filteredProducts}
                type="redmi"
                lang={lang}
              />
            )}
          </div>
          <ProductSection
            title="Новинки"
            products={newProducts}
            type="hp"
            lang={lang}
          />
          <div className="promo-banner-row">
            <PromoBanner
              title={translations[lang].discountsForAll}
              text={translations[lang].discountsText}
              image={img6}
              bgColor="green"
              onClick={() => navigate("/discounts")}
            />
            <PromoBanner
              title={translations[lang].freeDelivery}
              text={translations[lang].freeDeliveryText}
              image={img7}
              bgColor="orange"
              onClick={() => navigate("/delivery")}
            />
          </div>
          <ProductSection
            title={translations[lang].newIphone}
            products={newIPhoneProducts}
            type="iphone"
            lang={lang}
          />
          <BrandSection lang={lang} />
          <ProductSection
            title={translations[lang].popularSmartphones}
            products={popularSmartphones}
            lang={lang}
          />
          <ProductSection
            title={translations[lang].tabletsSection}
            products={tabletProducts}
            type="tablet"
            lang={lang}
          />
          <FeaturesSection features={features} lang={lang} />
          <Newsletter lang={lang} />
        </main>
        <Footer lang={lang} />
      </div>
    );
  };

  export default Home;