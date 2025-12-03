import './App.css';
import main from "./assets/main.png";
import coffeeImg from './assets/coffee.jpg';
import beveragesImg from './assets/beverages.jpg';
import candyImg from './assets/candy.jpg';
import burritosImg from './assets/burritos.jpg';
import groceryImg from './assets/grocery.jpg';
import croissantImg from './assets/croissant.jpg';

const MenuListItem = ({ item }) => (
  <div>
    <img 
      src={item.image} 
      alt={item.name || "Menu Item"} 
      style={{ width: 160, height: 160, objectFit: 'cover', borderRadius: 10, alignItems: 'center' }} 
    />
    <p>
      {item.name}
    </p>
  </div>
);

function Menu() {
  const menu_header = [
    { id: '1', name: 'Coffee', image: coffeeImg },
    { id: '2', name: 'Beverages', image: beveragesImg },
    { id: '3', name: 'Snacks and candy', image: candyImg },
    { id: '4', name: 'Hot food', image: burritosImg },
    { id: '5', name: 'Health/Grocery', image: groceryImg },
    { id: '6', name: 'Breakfast', image: croissantImg },
  ];

  return (
    <div
      className="Menu"
      style={{
        marginTop: 50,
        height: 400,
        display: 'flex',
        flexDirection: 'column', // stack heading + items vertically
        alignItems: 'center',    // horizontal centering
        justifyContent: 'center', // vertical centering
        gap: 30,                  // space between heading and items
      }}
    >
      <h1>Menu</h1>
      <div
        style={{
          display: 'flex',
          gap: 90,               // horizontal spacing between items
          flexWrap: 'wrap',      // wrap items if they exceed width
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {menu_header.map((item) => (
          <MenuListItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
export default Menu;