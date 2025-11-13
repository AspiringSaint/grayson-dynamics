

export default function Contact() {
    return (
        <div className="contact">
            <form>
                <h2>Contact</h2>
                <div className="form-input">
                    <label htmlFor="name">Name</label>
                    <input type="text" name="name" id="name" />
                </div>
                <div className="form-input">
                    <label htmlFor="email">Email</label>
                    <input type="email" name="email" id="email" />
                </div>
                <div className="form-input">
                    <label htmlFor="message">Message</label>
                    <textarea name="message" id="message"></textarea>
                </div>

                <button>Submit</button>
            </form>
        </div>
    )
}