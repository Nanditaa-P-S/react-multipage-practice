import "./Contact.css";
function Contact() {
    return (
        <div className="contact-container">
            <div className="contact-card">
                <h1>My Profile</h1>

                <div className="profile-circle">
                    N
                </div>

                <h2>Nanditaa PS</h2>
                <p className="role">Computer Science Student</p>

                <div className="details">
                    <p><b>College:</b> Sri Eshwar College of Engineering</p>
                    <p><b>Department:</b> CSE</p>
                    <p><b>Year:</b> Third Year</p>
                    <p><b>CGPA:</b> 9.05</p>
                    <p><b>Skills:</b> C, C++, Java, Python, React</p>
                    <p><b>Interests:</b> Web Development, Problem Solving</p>
                </div>
                <button className="contact-btn">
                    Thank You!
                </button>
            </div>
        </div>
    );
}
export default Contact;
