import pfp from "../assets/pfp.jpg";

function Profile() {
  return (
    <div className="profile-card">

      <img src={pfp} alt="Profile" />

      <h1>🎀 John Jermaine Sarmiento 🎀</h1>

      <div className="typing">
        🎀 Aspiring IT Professional
      </div>

      <p className="location">
        📍 Norzagaray, Bulacan
      </p>

    </div>
  );
}

export default Profile;