import ProfileCard from "./ProfileCard";

function App() {
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <ProfileCard
        name="John Doe"
        age={25}
        picture="https://randomuser.me/api/portraits/men/1.jpg"
      />

      <ProfileCard
        name="Jane Smith"
        age={28}
        picture="https://randomuser.me/api/portraits/women/2.jpg"
      />

      <ProfileCard
        name="Michael Brown"
        age={30}
        picture="https://randomuser.me/api/portraits/men/3.jpg"
      />
    </div>
  );
}

export default App;