   import { Link, useNavigate } from 'react-router-dom';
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

  export default Header;