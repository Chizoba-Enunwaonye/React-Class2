function ProfileCard(props) {
  return (
    <div style={cardStyle}>
      <img src={props.picture} alt={props.name} style={imageStyle} />
      <h2>{props.name}</h2>
      <p>Age: {props.age}</p>
    </div>
  );
}

const cardStyle = {
  border: "1px solid #ccc",
  borderRadius: "10px",
  padding: "15px",
  width: "200px",
  textAlign: "center",
  margin: "10px"
};

const imageStyle = {
  width: "100px",
  height: "100px",
  borderRadius: "50%",
  objectFit: "cover"
};

export default ProfileCard;