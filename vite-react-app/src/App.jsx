import "./App.css";
import ProfileCard from "./ProfileCard";

function App() {
  return (
    <div className="App">
      <ProfileCard
        name="Praveen Baithi"
        profession="Software Engineer"
        location="Hyderabad, India"
        age={26}
        flag={true}
      />
      <ProfileCard
        name="Baithi Praveen"
        profession="Software Engineer"
        location="GOA, India"
        age="28"
        flag={false}
      />
    </div>
  );
}

export default App;
