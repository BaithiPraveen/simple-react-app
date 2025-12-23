const name = "Praveen Baithi";
const profession = "Software Engineer";
const location = "Hyderabad, India";

function About(){
    return (
        <section id="about" className="about">
        <h2>About Me</h2>
        <p>
          Hello! I'm {name}, a passionate {profession} based in {location}. I
          love building web applications and learning new technologies.
        </p>
      </section>
    )
}
export default About;