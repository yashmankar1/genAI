import "../style/interview.scss";

const report = {
  matchScore: 0.85,
  skillGaps: [
    { skill: "Bootstrap", severity: "low" },
    {
      skill: "Formal Automated Testing Frameworks (Jest, Mocha)",
      severity: "medium",
    },
  ],
  technicalQuestions: [
    {
      question:
        "How do you handle state management in large-scale React applications, and when would you use Redux Toolkit over local state or Context API?",
      intention:
        "To evaluate the candidate's proficiency in Redux as required by the job description and understand their architectural decisions regarding state management.",
      answer:
        "Explain the concept of global vs local state. Discuss Redux Toolkit's ability to simplify setup, reduce boilerplate with createSlice, and handle asynchronous logic using createAsyncThunk. Mention when Context API is sufficient (e.g., theme, auth) versus when Redux is needed for predictable state management in complex healthcare workflows.",
    },
    {
      question:
        "Can you explain how you ensure database performance and security when designing REST APIs in Node.js and MongoDB for sensitive applications?",
      intention:
        "To test backend development skills, RESTful API design, and security best practices like authorization middleware, which are crucial for healthcare platforms.",
      answer:
        "Cover topics such as input validation, proper indexing in MongoDB to optimize queries, using middleware for authentication (JWT), role-based access control, and sanitizing inputs to prevent injection attacks.",
    },
    {
      question:
        "How do you approach debugging and testing your code before deploying it to production?",
      intention:
        "To assess the candidate's testing and debugging skills mentioned in the job description and observed in their internship experience.",
      answer:
        "Talk about using Postman for API testing, utilizing browser developer tools and console logging strategically, writing unit/integration tests if applicable, and checking edge cases like null values, failed network requests, and error boundary handling in React.",
    },
  ],
  behavioralQuestions: [
    {
      question:
        "Tell me about a time when you had to debug a critical issue under pressure, similar to how you fixed the Razorpay webhook flaw in your devMeet project.",
      intention:
        "To evaluate problem-solving under pressure, attention to detail, and accountability.",
      answer:
        "Use the STAR method (Situation, Task, Action, Result). Describe the specific issue, how you isolated the root cause, the steps you took to fix it securely, and how you verified the fix to ensure it wouldn't happen again.",
    },
    {
      question:
        "This role requires working 6 days a week from the office in Hyderabad. How do you manage your time and maintain high productivity in a fast-paced environment?",
      intention:
        "To check cultural fit, willingness to relocate/commute, and stamina for a 6-day work week setup.",
      answer:
        "Emphasize time management, prioritization techniques, personal discipline, and enthusiasm for transitioning from an internship to a full-time role.",
    },
  ],
  preparationPlan: [
    {
      day: 1,
      focus: "React & Redux Toolkit Refresh",
      tasks: [
        "Review Redux Toolkit core concepts (store, slices, thunks).",
        "Build a small mock component utilizing Redux state management.",
        "Brush up on React performance optimization techniques.",
      ],
    },
    {
      day: 2,
      focus: "Node.js, Express & REST APIs",
      tasks: [
        "Revise Express middleware creation and error handling.",
        "Practice writing secure authentication and authorization flows.",
        "Review MongoDB aggregation pipelines and indexing strategies.",
      ],
    },
    {
      day: 3,
      focus: "System Design & Healthcare Domain Context",
      tasks: [
        "Study basic system design principles for scalable web apps.",
        "Think about data models for patient management systems (appointments, medical records).",
        "Prepare talking points on how your previous projects showcase scalability and security.",
      ],
    },
    {
      day: 4,
      focus: "Mock Interview & Behavioral Prep",
      tasks: [
        "Practice answering technical and behavioral questions out loud.",
        "Review your resume projects (devMeet and CodeRay AI) to explain technical decisions effortlessly.",
        "Confirm travel and relocation logistics for the Hyderabad office.",
      ],
    },
    {
      day: 5,
      focus: "Testing & Quality",
      tasks: [
        "Review Jest or Mocha fundamentals, including suites, assertions, and mocks.",
        "Write unit tests for a React component and a Node.js utility.",
        "Practice testing edge cases and interpreting test failures.",
      ],
    },
    {
      day: 6,
      focus: "Bootstrap & Frontend Polish",
      tasks: [
        "Review Bootstrap's grid, responsive breakpoints, and common components.",
        "Build a responsive page using Bootstrap utilities.",
        "Compare the result with a CSS-based layout and note trade-offs.",
      ],
    },
    {
      day: 7,
      focus: "Final Review & Interview Readiness",
      tasks: [
        "Complete a timed mock interview covering technical and behavioral questions.",
        "Review your notes on Redux, APIs, testing, and identified skill gaps.",
        "Prepare questions for the interviewer and confirm interview logistics.",
      ],
    },
  ],
};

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

const Interview = () => (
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
                      <span className="accordion-chevron" aria-hidden="true" />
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
          <section className="score-card" aria-labelledby="match-score-heading">
            <h2 id="match-score-heading">Match score</h2>
            <div
              className="score-ring"
              style={{
                "--score": `${Math.round(report.matchScore * 100)}%`,
              }}
              role="img"
              aria-label={`Match score ${Math.round(
                report.matchScore * 100,
              )}%`}
            >
              <span>
                {Math.round(report.matchScore * 100)}
                <small>%</small>
              </span>
            </div>
            <p className="match-caption">Strong match for this role</p>
          </section>

          <section className="skill-gaps" aria-labelledby="skill-gaps-heading">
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

export default Interview;
