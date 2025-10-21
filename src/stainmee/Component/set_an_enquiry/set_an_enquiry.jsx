import "./set_an_enquiry.css";

function SetAnEnquiry() {
  return (
    <>
      <div className="enquiry-container">
        <h1>Set an Enquiry</h1>
        <form className="enquiry-form">
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" name="name" placeholder="Your Name" />

          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" placeholder="Your Email" />

          <label htmlFor="enquiry">Enquiry Details:</label>
          <textarea id="enquiry" name="enquiry" placeholder="Your Enquiry Details"></textarea>

          <button type="submit">Submit</button>
        </form>
      </div>
    </>
  );
}

export default SetAnEnquiry;
