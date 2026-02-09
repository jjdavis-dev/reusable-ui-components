import ProductCard from "./components/ProductCard";
import keyboardImg from "./assets/keyboard.jpg";

function App() {
  return (
    <div>
      <h1>My Store</h1>

      <div style={styles.gallery}>
        <ProductCard
          title="Laptop"
          price="$999"
          imageURL="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=60"
        />

        <ProductCard
          title="Smart Phone"
          price="$699"
          imageURL="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=60"
        />

        <ProductCard
          title="Keyboard"
          price="$129"
          imageURL={keyboardImg}
        />
      </div>
    </div>
  );
}

const styles = {
  gallery: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexWrap: "wrap",
  },
};

export default App;
