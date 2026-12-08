import React from "react";
import "../style/home.scss";

const Home = () => {
  return (
    <main className="home">
      <div className="interview-input-group">
        <div className="left">
          <label htmlFor="jobDescription">Job Description</label>
          <textarea
            name="jobDescription"
            id="jobDescription"
            placeholder="Enter job description here..."
          ></textarea>
        </div>
        <div className="right">
          <dive className="input-group">
            <p>
              Resume
              <small className="highlight">
                (Use Resume and self-description together for best results)
              </small>
            </p>
            <label className="file-label" htmlFor="resume">
              Upload Resume
            </label>
            <input
              hidden
              type="file"
              name="resume"
              id="resume"
              accept=".pdf"
            ></input>
          </dive>
          <div className="input-group">
            <label htmlFor="selfDescription">Self Description</label>
            <textarea
              name="selfDescription"
              id="selfDescription"
              placeholder="Enter your self description here..."
            ></textarea>
          </div>
          <button className="button primary-button" type="submit">
            Generate Interview Report
          </button>
        </div>
      </div>
    </main>
  );
};

export default Home;
