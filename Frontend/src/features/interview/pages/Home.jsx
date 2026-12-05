import React from "react";
import "../style/home.scss";

const Home = () => {
  return (
    <main className="home">
      <div className="left">
        <textarea
          name="jobDescription"
          id="jobDescription"
          placeholder="Enter job description here..."
        ></textarea>
      </div>
      <div className="right">
        <dive className="input-group">
          <label htmlFor="resume">Upload Resume</label>
          <input type="file" name="resume" id="resume" accept=".pdf"></input>
        </dive>
        <div className="input-group">
          <label htmlFor="selfDescription">Self Description</label>
          <textarea
            name="selfDescription"
            id="selfDescription"
            placeholder="Enter your self description here..."
          ></textarea>
        </div>
        <button type="submit">Generate Interview Report</button>
      </div>
    </main>
  );
};

export default Home;
