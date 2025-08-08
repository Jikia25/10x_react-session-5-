import { useState } from "react";
import "./contactForm.css";

function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [emailAdress, setEmailAdress] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  function HandleSubmit(e) {
    e.preventDefault();
  }

 
  return (
    <div>
      <form onSubmit={HandleSubmit}>
        <input
          onChange={(e) => {
            setFullName(e.target.value);
          }}
          name="fullName"
          type="text"
          value={fullName}
          placeholder="Full Name"
        />
        <input
          onChange={(e) => {
            setEmailAdress(e.target.value);
          }}
          name="emailAdress"
          type="email"
          value={emailAdress}
          placeholder="Email"
        />
        <select
          onChange={(e) => {
            setSubject(e.target.value);
          }}
          name="subject"
          value={subject}
        >
          <option value="Front_End">Front_End</option>
          <option value="Back_end">Back_end</option>
          <option value="Design">Design</option>
        </select>
        <textarea
          onChange={(e) => {
            setMessage(e.target.value);
          }}
          name="message"
          value={message}
          placeholder="Type Message"
        ></textarea>
        <p>characters Count : {message.length}</p>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
export default ContactForm;
