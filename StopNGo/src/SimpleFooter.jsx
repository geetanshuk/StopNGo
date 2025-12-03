import './SimpleFooter.css';

function SimpleFooter() {
  return (
    <footer className="simple-footer">
      <div className="footer-links">
        <ul>
          <li>Store Locations</li>
          <li>Contact Us</li>
          <li>Customer Support</li>
          <li>Accessibility</li>
        </ul>
      </div>
      <div className="footer-legal">
        <p>©2025 StopNGo, Inc.</p>
        <p>
          <span>Terms & Conditions</span> | 
          <span>Privacy Policy</span> | 
          <span>Do Not Sell or Share My Personal Information</span>
        </p>
      </div>
    </footer>
  );
}

export default SimpleFooter;
