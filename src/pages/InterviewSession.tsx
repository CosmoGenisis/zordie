import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { demoStore, scorePracticeAnswer } from "@/lib/demo-data";

interface SessionState {
  interviewType?: string;
  jobRole?: string;
  industry?: string;
  difficulty?: string;
}

const questionBank: Record<string, { question: string; keywords: string[] }[]> = {
  technical: [
    {
      question: "Tell me about a project you built. What was your role, which tools did you use, and what was the result?",
      keywords: ["project", "built", "result"],
    },
    {
      question: "How would you debug a slow or broken page in a React application?",
      keywords: ["measure", "network", "render", "test"],
    },
    {
      question: "How do you design an API and database table for job applications?",
      keywords: ["api", "database", "validation", "status"],
    },
    {
      question: "What would you improve in your strongest project if you had one more week?",
      keywords: ["testing", "accessibility", "performance", "users"],
    },
  ],
  behavioral: [
    {
      question: "Tell me about a difficult problem you solved. What did you do first, and what was the result?",
      keywords: ["problem", "action", "result"],
    },
    {
      question: "Describe a time you received critical feedback. How did you respond?",
      keywords: ["feedback", "learned", "changed"],
    },
    {
      question: "How do you prioritise when you have college, a startup and deadlines at the same time?",
      keywords: ["priority", "plan", "deadline"],
    },
    {
      question: "Why do you want this role, and what evidence shows you can do it?",
      keywords: ["role", "project", "skills"],
    },
  ],
};

const fallbackQuestions = questionBank.behavioral;

const InterviewSession = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state ?? {}) as SessionState;
  const interviewType = state.interviewType ?? "behavioral";
  const jobRole = state.jobRole || "Frontend Developer";
  const questions = useMemo(
    () => questionBank[interviewType] ?? fallbackQuestions,
    [interviewType],
  );

  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [answers, setAnswers] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [finished, setFinished] = useState(false);

  const current = questions[index];
  const feedback = scorePracticeAnswer(answer, current?.keywords ?? []);
  const allFeedback = answers.map((item, itemIndex) =>
    scorePracticeAnswer(item, questions[itemIndex].keywords),
  );
  const averageScore = allFeedback.length
    ? Math.round(allFeedback.reduce((sum, item) => sum + item.score, 0) / allFeedback.length)
    : 0;

  const handleNext = () => {
    if (answer.trim().split(/\s+/).filter(Boolean).length < 10) {
      setError("Write at least a few sentences before continuing. A short answer cannot show your thinking.");
      return;
    }
    setError("");
    const nextAnswers = [...answers, answer.trim()];
    setAnswers(nextAnswers);
    setAnswer("");

    if (index === questions.length - 1) {
      const finalFeedback = nextAnswers.map((item, itemIndex) =>
        scorePracticeAnswer(item, questions[itemIndex].keywords),
      );
      const score = Math.round(
        finalFeedback.reduce((sum, item) => sum + item.score, 0) / finalFeedback.length,
      );
      demoStore.addPracticeResult({
        id: `practice-${Date.now().toString(36)}`,
        interviewType,
        jobRole,
        score,
        completedAt: new Date().toISOString(),
      });
      setFinished(true);
      return;
    }
    setIndex(index + 1);
  };

  if (finished) {
    return (
      <Layout>
        <div className="container max-w-3xl py-12">
          <Card>
            <CardHeader>
              <CardTitle>Practice complete</CardTitle>
              <CardDescription>
                {jobRole} · {interviewType} · saved in this browser for the demo dashboard
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <p className="mb-2 text-sm text-gray-600">Rubric score</p>
                <p className="text-5xl font-bold">{averageScore}%</p>
                <Progress value={averageScore} className="mt-3" />
                <p className="mt-2 text-sm text-gray-500">
                  This is transparent practice feedback based on detail, examples, structure and relevant
                  keywords. It is not an AI hiring decision.
                </p>
              </div>
              <div className="space-y-4">
                {questions.map((item, itemIndex) => (
                  <div key={item.question} className="rounded-lg border p-4">
                    <p className="font-medium">{item.question}</p>
                    <p className="mt-2 text-sm text-gray-600">{answers[itemIndex]}</p>
                    <p className="mt-2 text-sm">
                      <strong>{allFeedback[itemIndex].score}%</strong> ·{" "}
                      {allFeedback[itemIndex].improvements[0] ?? "Keep this structure and add measurable results."}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <Button onClick={() => navigate("/job-seeker-dashboard")}>View dashboard</Button>
                <Button variant="outline" onClick={() => navigate("/practice-interview")}>
                  Practise again
                </Button>
                <Button variant="outline" onClick={() => navigate("/find-jobs")}>
                  Find jobs
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container max-w-3xl py-12">
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <Badge variant="outline">{jobRole}</Badge>
          <Badge variant="outline">{interviewType}</Badge>
          {state.difficulty && <Badge variant="outline">{state.difficulty}</Badge>}
        </div>
        <Card>
          <CardHeader>
            <CardDescription>
              Question {index + 1} of {questions.length}
            </CardDescription>
            <CardTitle className="text-2xl leading-snug">{current.question}</CardTitle>
            <Progress value={((index + 1) / questions.length) * 100} />
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              aria-label="Your interview answer"
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              placeholder="Use situation → action → result. Name the tools, your exact contribution and what changed."
              className="min-h-[180px]"
            />
            {error && (
              <p role="alert" className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}
            <div className="rounded-lg bg-gray-50 p-4 text-sm">
              <p className="font-medium">Live rubric hints</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-600">
                {feedback.improvements.slice(0, 3).map((item) => (
                  <li key={item}>{item}</li>
                ))}
                {feedback.strengths.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="flex justify-between gap-3">
              <Button variant="outline" onClick={() => navigate("/practice-interview")}>
                Exit practice
              </Button>
              <Button onClick={handleNext}>
                {index === questions.length - 1 ? "Finish and see feedback" : "Next question"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default InterviewSession;
