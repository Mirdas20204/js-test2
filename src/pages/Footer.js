   import { Link, useNavigate } from 'react-router-dom';
  import { translations, LanguageSwitcher, useLang } from '../lang';

 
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

  export default Footer;