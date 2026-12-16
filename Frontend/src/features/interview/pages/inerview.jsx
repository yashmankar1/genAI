import { useState, useEffect } from "react";
import { useInterview } from "../hooks/useInterview.js";
import "../style/interview.scss";
import { useParams } from "react-router";

const QuestionCard = ({ question, index }) => (
  <article className="question-card">
    <details className="question-accordion">
      <summary>
        <span className="question-number">Q{index + 1}</span>
        <h3>{question.question}</h3>
        <span className="accordion-chevron" aria-hidden="true" />
      </summary>
      <div className="question-body">
        <div className="question-detail">
          <h4>What this evaluates</h4>
          <p>{question.intention}</p>
        </div>
        <div className="question-detail answer-detail">
          <h4>Talking points</h4>
          <p>{question.answer}</p>
        </div>
      </div>
    </details>
  </article>
);

const Interview = () => {
  const { report, getReportById, getResumePdf, loading } = useInterview();
  const { interviewId } = useParams();
  const [reportError, setReportError] = useState(null);
  const [isDownloadingResume, setIsDownloadingResume] = useState(false);
  const [downloadError, setDownloadError] = useState(null);

  useEffect(() => {
    let isCurrent = true;

    getReportById(interviewId).catch((error) => {
      if (isCurrent) {
        setReportError(
          {
            interviewId,
            message:
              error.response?.data?.message ||
              "Unable to load this interview report.",
          },
        );
      }
    });

    return () => {
      isCurrent = false;
    };
  }, [interviewId, getReportById]);

  const handleGenerateResume = async () => {
    setIsDownloadingResume(true);
    setDownloadError(null);

    try {
      await getResumePdf(interviewId);
    } catch (error) {
      setDownloadError(
        error.response?.data?.message || "Unable to generate resume PDF.",
      );
    } finally {
      setIsDownloadingResume(false);
    }
  };

  if (loading) {
    return <main className="interview-page">Loading interview report...</main>;
  }

  if (reportError?.interviewId === interviewId) {
    return (
      <main className="interview-page" role="alert">
        {reportError.message}
      </main>
    );
  }

  if (!report) {
    return (
      <main className="interview-page">No interview report available.</main>
    );
  }

  const matchScore = Math.round(report.matchScore);

  return (
    <main className="interview-page">
      <div className="report-layout">
        <div className="report-body">
          <input
            className="section-selector"
            type="radio"
            name="report-section"
            id="show-technical"
            aria-label="Show technical questions"
            defaultChecked
          />
          <input
            className="section-selector"
            type="radio"
            name="report-section"
            id="show-behavioral"
            aria-label="Show behavioral questions"
          />
          <input
            className="section-selector"
            type="radio"
            name="report-section"
            id="show-roadmap"
            aria-label="Show road map"
          />
          <nav className="report-navigation" aria-label="Report sections">
            <p className="navigation-title">Sections</p>
            <label htmlFor="show-technical">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m8 7-5 5 5 5m8-10 5 5-5 5" />
              </svg>
              <span>Technical Questions</span>
              <span className="navigation-count">
                {report.technicalQuestions.length}
              </span>
            </label>
            <label htmlFor="show-behavioral">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 5.5h14A2.5 2.5 0 0 1 21.5 8v7a2.5 2.5 0 0 1-2.5 2.5h-7L7 21v-3.5H5A2.5 2.5 0 0 1 2.5 15V8A2.5 2.5 0 0 1 5 5.5Z" />
              </svg>
              <span>Behavioral Questions</span>
              <span className="navigation-count">
                {report.behavioralQuestions.length}
              </span>
            </label>
            <label htmlFor="show-roadmap">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m4 20 16-16-7 16-2.5-6.5L4 11l16-7" />
              </svg>
              <span>Road Map</span>
              <span className="navigation-count">
                {report.preparationPlan.length}
              </span>
            </label>
            <button
              className="resume-download-button"
              type="button"
              onClick={handleGenerateResume}
              disabled={isDownloadingResume}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m3.5 18 4-11 4 11m-6.5-4h5M15 7v11" />
                <path d="m19 3 .7 1.8 1.8.7-1.8.7L19 8l-.7-1.8-1.8-.7 1.8-.7L19 3Z" />
              </svg>
              <span>
                {isDownloadingResume ? "Generating PDF..." : "Generate Resume"}
              </span>
            </button>
            {downloadError && (
              <p className="resume-download-error" role="alert">
                {downloadError}
              </p>
            )}
          </nav>

          <div className="report-content">
            <section
              className="report-section"
              id="technical-questions"
              aria-labelledby="technical-heading"
            >
              <div className="section-heading">
                <h2 id="technical-heading">Technical Questions</h2>
                <span className="section-count">
                  {report.technicalQuestions.length} questions
                </span>
              </div>
              <div className="question-list">
                {report.technicalQuestions.map((question, index) => (
                  <QuestionCard
                    key={question.question}
                    question={question}
                    index={index}
                  />
                ))}
              </div>
            </section>

            <section
              className="report-section"
              id="behavioral-questions"
              aria-labelledby="behavioral-heading"
            >
              <div className="section-heading">
                <h2 id="behavioral-heading">Behavioral Questions</h2>
                <span className="section-count">
                  {report.behavioralQuestions.length} questions
                </span>
              </div>
              <div className="question-list">
                {report.behavioralQuestions.map((question, index) => (
                  <QuestionCard
                    key={question.question}
                    question={question}
                    index={index}
                  />
                ))}
              </div>
            </section>

            <section
              className="report-section"
              id="road-map"
              aria-labelledby="road-map-heading"
            >
              <div className="section-heading">
                <h2 id="road-map-heading">Road Map</h2>
                <span className="section-count">
                  {report.preparationPlan.length} days
                </span>
              </div>
              <ol className="roadmap-list">
                {report.preparationPlan.map((day) => (
                  <li className="roadmap-day" key={day.day}>
                    <details className="roadmap-accordion">
                      <summary>
                        <span className="day-label">DAY {day.day}</span>
                        <h3>{day.focus}</h3>
                        <span
                          className="accordion-chevron"
                          aria-hidden="true"
                        />
                      </summary>
                      <ul className="roadmap-tasks">
                        {day.tasks.map((task) => (
                          <li key={task}>{task}</li>
                        ))}
                      </ul>
                    </details>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <aside className="report-insights" aria-label="Report insights">
            <section
              className="score-card"
              aria-labelledby="match-score-heading"
            >
              <h2 id="match-score-heading">Match score</h2>
              <div
                className="score-ring"
                style={{
                  "--score": `${matchScore}%`,
                }}
                role="img"
                aria-label={`Match score ${matchScore}%`}
              >
                <span>
                  {matchScore}
                  <small>%</small>
                </span>
              </div>
              <p className="match-caption">Strong match for this role</p>
            </section>

            <section
              className="skill-gaps"
              aria-labelledby="skill-gaps-heading"
            >
              <div className="insights-heading">
                <h2 id="skill-gaps-heading">Skill gaps</h2>
                <span>{report.skillGaps.length}</span>
              </div>
              <p className="insights-description">
                Skills to strengthen before your interview.
              </p>
              <ul>
                {report.skillGaps.map((gap) => (
                  <li
                    className={`skill-gap skill-gap-${gap.severity}`}
                    key={gap.skill}
                  >
                    <span>{gap.skill}</span>
                    <span className={`severity severity-${gap.severity}`}>
                      {gap.severity}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default Interview;
