



function ProfileCard(props) {
    const sum = props.age + 4;
    return (
        <div className="profile-card">
            <h1>{props.name}</h1>
            <p>{props.profession}</p>
            <p>{props.location}</p>
            <p>Age after 4 years: {sum}</p>
            <p>Status: {props.flag ? "Active" : "Inactive"}</p>
        </div>
    );
}
export default ProfileCard;