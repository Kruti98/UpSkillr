import { useParams } from "react-router-dom";
import { assessments } from "../data/assessment/index.js";
import Quiz from "../Components/Quiz";

export default function CourseAssessment() {
  const { courseId } = useParams();
  const normalizedCourseId = courseId.charAt(0).toUpperCase() + courseId.slice(1);
  const courseData = assessments[normalizedCourseId];
  const questions = courseData?.questions;

  if (!courseData || !questions || questions.length === 0) {
    return (
      <div style={{ 
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(circle at top, #0b3c4d 0%, #050b14 45%, #02040a 100%)",
        padding: "2rem"
      }}>
        <div style={{ 
          textAlign: "center",
          padding: "3rem",
          borderRadius: "18px",
          background: "linear-gradient(180deg, rgba(16, 34, 56, 0.92), rgba(8, 16, 30, 0.95))",
          border: "1px solid rgba(0, 255, 255, 0.08)",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.6)"
        }}>
          <h2 style={{ 
            fontSize: "2rem", 
            color: "#ff4466", 
            marginBottom: "1rem",
            fontWeight: "700"
          }}>
            ❌ Assessment Not Found
          </h2>
          <p style={{ 
            color: "#9fdcff", 
            fontSize: "1.1rem",
            marginBottom: "0.5rem"
          }}>
            Course ID: <strong style={{ color: "#00eaff" }}>{courseId}</strong>
          </p>
          <button
            onClick={() => window.history.back()}
            style={{
              marginTop: "2rem",
              padding: "12px 28px",
              borderRadius: "10px",
              border: "none",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
              color: "#021018",
              background: "linear-gradient(135deg, #00eaff, #1cbfff)",
              boxShadow: "0 0 20px rgba(0, 234, 255, 0.45)"
            }}
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return <Quiz questions={questions} courseInfo={courseData} />;
}