import { useEffect, useState, useRef } from "react";
import "../style/home.scss";
import { useInterview } from "../hooks/useInterview.js";
import { useNavigate } from "react-router";

const DocumentIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 3.75h7l4 4v12.5H7a2 2 0 0 1-2-2v-12.5a2 2 0 0 1 2-2Z" />
    <path d="M14 3.75v4h4M9 13h6m-6 3.5h6" />
  </svg>
);

const ResumeIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M8 7.5h11a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 19V9A1.5 1.5 0 0 1 8 7.5Z" />
    <path d="M9.5 7.5V5.75A1.75 1.75 0 0 1 11.25 4h3.5a1.75 1.75 0 0 1 1.75 1.75V7.5m-6 5h4.5m-2.25-2.25v4.5M4 10v9" />
  </svg>
);

const PersonIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="10" cy="7" r="3" />
    <path d="M4.5 19v-1.5A5.5 5.5 0 0 1 10 12h1m3.5-1.5 1.25 1.25L19 9m-5 7.5h5m-2.5-2.5v5" />
  </svg>
);

const UploadIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 3.75h7l4 4v12.5H7a2 2 0 0 1-2-2v-12.5a2 2 0 0 1 2-2Z" />
    <path d="M14 3.75v4h4m-6 9v-5m-2 2 2-2 2 2" />
  </svg>
);

const Home = () => {
  const { loading, generateReport, getReports, reports } = useInterview();
  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const [generationError, setGenerationError] = useState("");
  const [reportsError, setReportsError] = useState("");
  const resumeInputRef = useRef();

  const navigate = useNavigate();
  const wordCount = jobDescription.trim()
    ? jobDescription.trim().split(/\s+/).length
    : 0;

  useEffect(() => {
    let isCurrent = true;

    getReports().catch((error) => {
      if (isCurrent) {
        setReportsError(
          error.response?.data?.message || "Unable to load previous reports.",
        );
      }
    });

    return () => {
      isCurrent = false;
    };
  }, [getReports]);

  const handleGenerateReport = async () => {
    const resumeFile = resumeInputRef.current?.files?.[0];
    setGenerationError("");

    if (!jobDescription.trim()) {
      setGenerationError("Please enter a job description.");
      return;
    }

    if (!resumeFile) {
      setGenerationError("Please upload a PDF resume.");
      return;
    }

    if (!/\.pdf$/i.test(resumeFile.name)) {
      setGenerationError("Only PDF resumes are supported.");
      return;
    }

    if (resumeFile.size > 10 * 1024 * 1024) {
      setGenerationError("The resume must be 10 MB or smaller.");
      return;
    }

    try {
      const data = await generateReport({
        jobDescription,
        selfDescription,
        resumeFile,
      });
      if (data?._id) {
        navigate(`/interview/${data._id}`);
      } else {
        setGenerationError("The report response did not include an ID.");
      }
    } catch (error) {
      setGenerationError(
        error.response?.data?.message ||
          "Unable to generate the interview report. Please try again.",
      );
    }
  };

  return (
    <div className="home">
      <header className="site-header">
        <div className="site-header-inner">
          <div className="site-brand">
            <span className="site-brand-mark" aria-hidden="true">
              ✣
            </span>
            <span>Interview Prep</span>
          </div>
          <span className="site-header-label">INTERVIEW WORKSPACE</span>
        </div>
      </header>

      <main className="home-content">
        <section className="intro" aria-labelledby="page-title">
          <h1 id="page-title">Interview Report Generator</h1>
          <p>
            Pair the target role with your background to generate tailored
            interview questions, skill-gap analysis, and talking points.
          </p>
        </section>

        <div className="interview-input-group">
          <section className="input-card job-description-card">
            <div className="card-heading">
              <label className="field-title" htmlFor="jobDescription">
                <DocumentIcon />
                Job Description
              </label>
              <span className="field-badge">Required</span>
            </div>
            <textarea
              onChange={(e) => setJobDescription(e.target.value)}
              value={jobDescription}
              className="job-description-input"
              name="jobDescription"
              id="jobDescription"
              placeholder="Enter job description here..."
            />
            <div className="field-footer">
              <span>{wordCount} words</span>
              <button
                type="button"
                className="text-button"
                onClick={() => setJobDescription("")}
              >
                Clear text
              </button>
            </div>
          </section>

          <div className="right-column">
            <section className="input-card resume-card">
              <div className="card-heading">
                <h2 className="field-title">
                  <ResumeIcon />
                  Resume
                </h2>
                <span className="field-note">PDF only</span>
              </div>
              <div className="upload-hint">
                <span className="hint-icon" aria-hidden="true">
                  ✧
                </span>
                <p>
                  Use Resume and self-description together for best results.
                </p>
              </div>
              <label className="upload-box" htmlFor="resume">
                <UploadIcon />
                <span className="upload-title">Upload Resume</span>
                <span className="upload-caption">
                  Click to browse or drag &amp; drop (max 10 MB)
                </span>
                <input
                  ref={resumeInputRef}
                  className="file-input"
                  type="file"
                  name="resume"
                  id="resume"
                  accept=".pdf,application/pdf"
                />
              </label>
            </section>

            <section className="input-card self-description-card">
              <div className="card-heading">
                <label className="field-title" htmlFor="selfDescription">
                  <PersonIcon />
                  Self Description
                </label>
                <span className="field-note">Recommended</span>
              </div>
              <textarea
                onChange={(e) => setSelfDescription(e.target.value)}
                className="self-description-input"
                name="selfDescription"
                id="selfDescription"
                placeholder="Enter your self description here..."
              />
              <p className="helper-text">
                Highlight projects, target seniority, or areas you want to focus
                on.
              </p>
            </section>

            <button
              onClick={handleGenerateReport}
              className="generate-button"
              type="button"
              disabled={loading}
            >
              <span aria-hidden="true">✣</span>
              {loading ? "Generating..." : "Generate Interview Report"}
            </button>
            {generationError && (
              <p className="generation-error" role="alert">
                {generationError}
              </p>
            )}
          </div>
        </div>
      </main>
      {reports.length > 0 && (
        <section className="previous-reports">
          <h2>Previous Reports</h2>
          <ul>
            {reports.map((report) => (
              <li key={report._id}>
                <button
                  type="button"
                  className="previous-report-button"
                  onClick={() => navigate(`/interview/${report._id}`)}
                >
                  {report.title || "Untitled interview report"}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      {reportsError && (
        <p className="reports-error" role="alert">
          {reportsError}
        </p>
      )}

      <footer className="site-footer">
        <div className="site-footer-inner">
          <span>Interview Report Generator</span>
          <span>Prepare with clarity. Interview with confidence.</span>
        </div>
      </footer>
    </div>
  );
};

export default Home;
