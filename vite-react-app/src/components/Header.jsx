const name = "Praveen Baithi";
const profession = "Software Engineer";
const location = "Hyderabad, India";

function Header() {
  return (
    <header className="header">
      <h1>{name}</h1>
      <p>{profession}</p>
      <p>{location}</p>
      <nav>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

export default Header;
