import './App.css';
import main from "./assets/main.png";

function Front() {
  return (
    <div className="front_cover">
      <div className="section_left">
        <img className="main" src={main} alt="Main Visual" />
      </div>
      <div className="section_right">
        <h1 className="front_title">Stop N Go</h1>
        <p className="front_text">
          Welcome to <strong>Stop N Go Gas Station</strong>, your go-to stop for fuel and fresh, hot food on the go!  
          Whether you’re craving <strong>piping hot pizza</strong>, <strong>tasty wraps</strong>, or other quick bites, we’ve got you covered.  
          Stop by, grab something delicious, and keep rolling—fast, fresh, and ready whenever you are!
        </p>
      </div>
    </div>
  );
}

export default Front;
