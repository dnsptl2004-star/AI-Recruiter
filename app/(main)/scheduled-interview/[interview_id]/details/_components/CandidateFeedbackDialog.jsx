<<<<<<< HEAD
=======

>>>>>>> friend/main
"use client";

import React, { useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

function safeParse(obj) {
  if (typeof obj === "string") {
    try {
      return JSON.parse(obj);
    } catch {
<<<<<<< HEAD
      return obj;
=======
      return {};
>>>>>>> friend/main
    }
  }
  return obj || {};
}

function getJobPosition(interview) {
  if (!interview) return null;
<<<<<<< HEAD
=======

>>>>>>> friend/main
  if (typeof interview === "string") {
    try {
      interview = JSON.parse(interview);
    } catch {
      return null;
    }
  }
<<<<<<< HEAD
  return interview.jobposition || interview.jobPosition || interview.position || null;
}

export default function CandidateFeedbackDialog({candidate = {}}) {
  let parsedFeedback = {};
  try {
    parsedFeedback =
      typeof candidate.feedback === "string"
        ? JSON.parse(candidate.feedback)
        : candidate.feedback || {};
  } catch (err) {
    parsedFeedback = {};
  }

  const feedback = parsedFeedback?.feedback || {};
  const rating = feedback?.rating || {};
=======

  return (
    interview.jobposition ||
    interview.jobPosition ||
    interview.position ||
    null
  );
}

export default function CandidateFeedbackDialog({ candidate = {} }) {
  const parsedFeedback = safeParse(candidate?.feedback);

  const feedback = parsedFeedback?.feedback || {};
  const rating = feedback?.rating || {};

>>>>>>> friend/main
  const ratingKeys = [
    "technicalSkills",
    "communication",
    "problemSolving",
    "experience",
    "confidence",
    "overall",
  ];

  const averageRating = useMemo(() => {
<<<<<<< HEAD
    const total = ratingKeys.reduce((s, k) => s + (Number(rating[k]) || 0), 0);
    return ratingKeys.length ? Math.round(total / ratingKeys.length) : 0;
  }, [rating]);

  const formatLabel = (key) =>
    key.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase());

  const buildEmailBody = () => {
    const lines = [];
    lines.push(`Hello Hiring Team,`);
    lines.push("");
    lines.push(
      `Please find the interview feedback for ${candidate?.user_name || "the candidate"} below.`
    );
=======
    const total = ratingKeys.reduce(
      (sum, key) => sum + (Number(rating[key]) || 0),
      0
    );

    return ratingKeys.length
      ? Math.round(total / ratingKeys.length)
      : 0;
  }, [rating]);

  const formatLabel = (key) =>
    key
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (s) => s.toUpperCase());

  const buildEmailBody = () => {
    const lines = [];

    lines.push("Hello Hiring Team,");
    lines.push("");

    lines.push(
      `Please find the interview feedback for ${
        candidate?.user_name || "the candidate"
      } below.`
    );

>>>>>>> friend/main
    lines.push("");
    lines.push(`Candidate: ${candidate?.user_name || "Unknown"}`);
    lines.push(`Email: ${candidate?.user_email || "N/A"}`);
    lines.push("");
<<<<<<< HEAD
    lines.push(`Ratings:`);
    ratingKeys.forEach((k) => {
      lines.push(`• ${formatLabel(k)}: ${rating[k] ?? 0}/10`);
    });
    lines.push(`• Average Rating: ${averageRating}/10`);
    lines.push("");
    lines.push(`Performance Summary:`);
    lines.push(feedback?.summary || "No summary available.");
    lines.push("");
    lines.push(`Recommendation:`);
    lines.push(
      `${feedback?.recommendation === false ? "Not recommended" : "Recommended"}${
        feedback?.recommendationMsg ? ` — ${feedback.recommendationMsg}` : ""
      }`
    );
    lines.push("");
    lines.push("");
    lines.push(`Best regards,`);
    lines.push(`${candidate?.user_name || "the candidate"}`);
=======

    lines.push("Ratings:");

    ratingKeys.forEach((key) => {
      lines.push(`• ${formatLabel(key)}: ${rating[key] ?? 0}/10`);
    });

    lines.push(`• Average Rating: ${averageRating}/10`);
    lines.push("");

    lines.push("Performance Summary:");
    lines.push(feedback?.summary || "No summary available.");
    lines.push("");

    lines.push("Recommendation:");

    lines.push(
      `${
        feedback?.recommendation === false
          ? "Not recommended"
          : "Recommended"
      }${
        feedback?.recommendationMsg
          ? ` — ${feedback.recommendationMsg}`
          : ""
      }`
    );

    lines.push("");
    lines.push("Best regards,");
    lines.push(candidate?.user_name || "the candidate");

>>>>>>> friend/main
    return lines.join("\n");
  };

  const openGmailCompose = () => {
<<<<<<< HEAD
    const to = "dnsptl2004@gmail.com";
    const subject = `Feedback: ${candidate?.user_name || "Candidate"} — Interview Summary`;
=======
    const to = "";
    const subject = `Feedback: ${
      candidate?.user_name || "Candidate"
    } — Interview Summary`;

>>>>>>> friend/main
    const body = buildEmailBody();

    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to,
      su: subject,
      body,
    });

    const url = `https://mail.google.com/mail/?${params.toString()}`;
<<<<<<< HEAD
=======

>>>>>>> friend/main
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="text-primary">
          View Report
        </Button>
      </DialogTrigger>

<<<<<<< HEAD
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Feedback</DialogTitle>
          <DialogDescription asChild>
            <div className="mt-5 space-y-6">
              <div className="flex items-center gap-5">
                <div className="h-14 w-14 rounded-full bg-primary flex items-center justify-center text-white font-bold text-lg">
                  {candidate?.user_name?.[0] || "?"}
                </div>
                <div>
                  <div className="text-lg font-semibold">
                    {candidate?.user_name || "Unknown"}
                  </div>
                  <div className="text-sm text-gray-500">
                    {candidate?.user_email || "N/A"}
                  </div>
                </div>
                <div className="ml-auto text-right">
                  <div className="text-sm text-gray-500">Average Rating</div>
                  <div className="text-xl font-bold">{averageRating}/10</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="font-semibold text-primary">Skills Assessment</div>
                    <div className="text-sm text-gray-500">Detailed ratings</div>
                  </div>

                  <div className="space-y-4">
                    {ratingKeys.map((key) => {
                      const val = Number(rating[key]) || 0;
                      return (
                        <div key={key} className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <div className="font-medium">{formatLabel(key)}</div>
                            <div className="text-sm text-gray-600">{val}/10</div>
                          </div>
                          <Progress
                            value={Math.min(Math.max(val * 10, 0), 100)}
                            className="h-2 rounded"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="font-semibold text-primary">Performance Summary</div>
                  <div className="p-4 bg-secondary rounded-md">
                    <p className="text-sm text-gray-800 whitespace-pre-wrap">
                      {feedback?.summary || "No summary available."}
                    </p>
                  </div>

                  {feedback?.strengths && feedback.strengths.length > 0 && (
                    <div className="p-4 bg-green-50 rounded-md">
                      <div className="font-semibold text-green-700 mb-2">Strengths</div>
                      <ul className="text-sm text-gray-700 list-disc list-inside">
                        {feedback.strengths.map((strength, i) => (
                          <li key={i}>{strength}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {feedback?.weaknesses && feedback.weaknesses.length > 0 && (
                    <div className="p-4 bg-red-50 rounded-md">
                      <div className="font-semibold text-red-700 mb-2">Areas for Improvement</div>
                      <ul className="text-sm text-gray-700 list-disc list-inside">
                        {feedback.weaknesses.map((weakness, i) => (
                          <li key={i}>{weakness}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div
                    className={`p-4 rounded-md ${
                      feedback?.recommendation === false ? "bg-red-50" : "bg-green-50"
                    }`}
                  >
                    <div
                      className={`font-semibold ${
                        feedback?.recommendation === false ? "text-red-700" : "text-green-700"
                      }`}
                    >
                      {feedback?.recommendation === false ? "Not recommended" : "Recommended"}
                    </div>
                    <div className="text-sm text-gray-700 mt-2">
                      {feedback?.recommendationMsg || "No recommendation message."}
                    </div>
                  </div>
                </div>
              </div>

              {feedback?.questionAnalysis && feedback.questionAnalysis.length > 0 && (
                <div className="space-y-4">
                  <div className="font-semibold text-primary">Question-by-Question Analysis</div>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {feedback.questionAnalysis.map((qa, i) => (
                      <div key={i} className="p-4 bg-secondary rounded-md space-y-2">
                        <div className="flex justify-between items-start">
                          <div className="font-medium text-sm">Q{qa.questionNumber || i + 1}</div>
                          <div className="text-sm font-bold text-primary">{qa.rating || 0}/10</div>
                        </div>
                        <div className="text-xs text-gray-600">
                          <div className="font-medium">Question:</div>
                          <div className="truncate">{qa.question || "N/A"}</div>
                        </div>
                        <div className="text-xs text-gray-600">
                          <div className="font-medium">Answer:</div>
                          <div className="line-clamp-2">{qa.answer || "N/A"}</div>
                        </div>
                        <div className="text-xs text-gray-700">
                          <div className="font-medium">Feedback:</div>
                          <div>{qa.feedback || "No feedback provided."}</div>
                        </div>
                        {qa.strengths && qa.strengths.length > 0 && (
                          <div className="text-xs">
                            <div className="font-medium text-green-700">Strengths:</div>
                            <ul className="list-disc list-inside text-gray-700">
                              {qa.strengths.map((s, si) => <li key={si}>{s}</li>)}
                            </ul>
                          </div>
                        )}
                        {qa.weaknesses && qa.weaknesses.length > 0 && (
                          <div className="text-xs">
                            <div className="font-medium text-red-700">Areas to Improve:</div>
                            <ul className="list-disc list-inside text-gray-700">
                              {qa.weaknesses.map((w, wi) => <li key={wi}>{w}</li>)}
                            </ul>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end">
                <Button
                  onClick={openGmailCompose}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Send Full Report via Gmail
                </Button>
              </div>
            </div>
          </DialogDescription>
        </DialogHeader>
=======
      <DialogContent className="w-[95vw] max-w-3xl max-h-[90vh] overflow-y-auto p-4 sm:p-6">

        <DialogHeader className="mb-4">
          <DialogTitle className="text-xl font-bold">
            Candidate Feedback Report
          </DialogTitle>

          <DialogDescription>
            Complete interview performance and feedback report.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">

          {/* Candidate Information */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 border-b pb-5">

            <div className="h-14 w-14 shrink-0 rounded-full bg-primary flex items-center justify-center text-white font-bold text-lg">
              {candidate?.user_name?.[0] || "?"}
            </div>

            <div className="min-w-0">
              <div className="text-lg font-semibold break-words">
                {candidate?.user_name || "Unknown"}
              </div>

              <div className="text-sm text-gray-500 break-all">
                {candidate?.user_email || "N/A"}
              </div>
            </div>

            <div className="sm:ml-auto sm:text-right">
              <div className="text-sm text-gray-500">
                Average Rating
              </div>

              <div className="text-2xl font-bold text-primary">
                {averageRating}/10
              </div>
            </div>

          </div>

          {/* Ratings and Performance */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Skills Assessment */}
            <div className="space-y-4">

              <div className="flex items-center justify-between gap-2">
                <div className="font-semibold text-primary">
                  Skills Assessment
                </div>

                <div className="text-xs text-gray-500">
                  Detailed ratings
                </div>
              </div>

              <div className="space-y-4">

                {ratingKeys.map((key) => {
                  const val = Math.min(
                    Math.max(Number(rating[key]) || 0, 0),
                    10
                  );

                  return (
                    <div key={key} className="space-y-1">

                      <div className="flex justify-between text-sm">
                        <div className="font-medium">
                          {formatLabel(key)}
                        </div>

                        <div className="text-gray-600">
                          {val}/10
                        </div>
                      </div>

                      <Progress
                        value={val * 10}
                        className="h-2 rounded"
                      />

                    </div>
                  );
                })}

              </div>
            </div>

            {/* Performance Summary */}
            <div className="space-y-4">

              <div className="font-semibold text-primary">
                Performance Summary
              </div>

              <div className="p-4 bg-secondary rounded-md">
                <p className="text-sm text-gray-800 whitespace-pre-wrap break-words">
                  {feedback?.summary || "No summary available."}
                </p>
              </div>

              {/* Strengths */}
              {feedback?.strengths &&
                feedback.strengths.length > 0 && (
                  <div className="p-4 bg-green-50 rounded-md">

                    <div className="font-semibold text-green-700 mb-2">
                      Strengths
                    </div>

                    <ul className="text-sm text-gray-700 list-disc list-inside space-y-1">
                      {feedback.strengths.map((strength, i) => (
                        <li key={i}>{strength}</li>
                      ))}
                    </ul>

                  </div>
                )}

              {/* Weaknesses */}
              {feedback?.weaknesses &&
                feedback.weaknesses.length > 0 && (
                  <div className="p-4 bg-red-50 rounded-md">

                    <div className="font-semibold text-red-700 mb-2">
                      Areas for Improvement
                    </div>

                    <ul className="text-sm text-gray-700 list-disc list-inside space-y-1">
                      {feedback.weaknesses.map((weakness, i) => (
                        <li key={i}>{weakness}</li>
                      ))}
                    </ul>

                  </div>
                )}

              {/* Recommendation */}
              <div
                className={`p-4 rounded-md ${
                  feedback?.recommendation === false
                    ? "bg-red-50"
                    : "bg-green-50"
                }`}
              >

                <div
                  className={`font-semibold ${
                    feedback?.recommendation === false
                      ? "text-red-700"
                      : "text-green-700"
                  }`}
                >
                  {feedback?.recommendation === false
                    ? "Not recommended"
                    : "Recommended"}
                </div>

                <div className="text-sm text-gray-700 mt-2 whitespace-pre-wrap">
                  {feedback?.recommendationMsg ||
                    "No recommendation message."}
                </div>

              </div>

            </div>
          </div>

          {/* Question Analysis */}
          {feedback?.questionAnalysis &&
            feedback.questionAnalysis.length > 0 && (

              <div className="space-y-4">

                <div className="font-semibold text-primary">
                  Question-by-Question Analysis
                </div>

                <div className="space-y-3">

                  {feedback.questionAnalysis.map((qa, i) => (

                    <div
                      key={i}
                      className="p-4 bg-secondary rounded-md space-y-3"
                    >

                      <div className="flex justify-between items-center gap-3">
                        <div className="font-medium text-sm">
                          Q{qa.questionNumber || i + 1}
                        </div>

                        <div className="text-sm font-bold text-primary">
                          {qa.rating || 0}/10
                        </div>
                      </div>

                      {/* Question */}
                      <div className="text-sm text-gray-600">
                        <div className="font-medium mb-1">
                          Question:
                        </div>

                        <div className="whitespace-pre-wrap break-words">
                          {qa.question || "N/A"}
                        </div>
                      </div>

                      {/* Answer */}
                      <div className="text-sm text-gray-600">
                        <div className="font-medium mb-1">
                          Answer:
                        </div>

                        <div className="whitespace-pre-wrap break-words">
                          {qa.answer || "N/A"}
                        </div>
                      </div>

                      {/* Feedback */}
                      <div className="text-sm text-gray-700">
                        <div className="font-medium mb-1">
                          Feedback:
                        </div>

                        <div className="whitespace-pre-wrap break-words">
                          {qa.feedback || "No feedback provided."}
                        </div>
                      </div>

                      {/* Question Strengths */}
                      {qa.strengths &&
                        qa.strengths.length > 0 && (

                          <div className="text-sm">

                            <div className="font-medium text-green-700 mb-1">
                              Strengths:
                            </div>

                            <ul className="list-disc list-inside text-gray-700 space-y-1">
                              {qa.strengths.map((s, si) => (
                                <li key={si}>{s}</li>
                              ))}
                            </ul>

                          </div>
                        )}

                      {/* Question Weaknesses */}
                      {qa.weaknesses &&
                        qa.weaknesses.length > 0 && (

                          <div className="text-sm">

                            <div className="font-medium text-red-700 mb-1">
                              Areas to Improve:
                            </div>

                            <ul className="list-disc list-inside text-gray-700 space-y-1">
                              {qa.weaknesses.map((w, wi) => (
                                <li key={wi}>{w}</li>
                              ))}
                            </ul>

                          </div>
                        )}

                    </div>

                  ))}

                </div>
              </div>
            )}

          {/* Gmail Button */}
          <div className="flex justify-end border-t pt-4">

            <Button
              onClick={openGmailCompose}
              className="bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-auto"
            >
              Send Full Report via Gmail
            </Button>

          </div>

        </div>

>>>>>>> friend/main
      </DialogContent>
    </Dialog>
  );
}
