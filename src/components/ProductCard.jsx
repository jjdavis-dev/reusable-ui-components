function ProductCard(props) {
    return (
      <div style={styles.card}>
        <img src={props.imageURL} alt={props.title} style={styles.image} />
        <h3>{props.title}</h3>
        <p>{props.price}</p>
      </div>
    );
  }
  
  const styles = {
    card: {
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "12px",
      width: "200px",
      textAlign: "center",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
    },
    image: {
      width: "100%",
      height: "140px",
      objectFit: "cover",
      borderRadius: "4px"
    }
  };
  
  export default ProductCard;
    