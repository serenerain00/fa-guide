AI-Assisted Adjudication Workflow (First Advantage POC)

Create a high-fidelity enterprise SaaS UI prototype that demonstrates how AI can assist a background screening adjudication specialist in reviewing a candidate’s report.

This should represent a modern enterprise workflow dashboard similar to products like Salesforce or Workday, designed for compliance and risk review professionals.

The goal is to show AI augmenting the adjudication process, not replacing the user.

⸻

Main Screen: Adjudication Case Review

Create a screen titled:

Candidate Adjudication Review

Include the following layout sections:

Left Panel – Candidate Summary

Display candidate information including:
	•	Candidate Name
	•	Case ID
	•	Employer
	•	Job Role
	•	Jurisdiction
	•	Report Status
	•	Screening Package

Below this include:

Background Check Results

Show several records such as:
	•	Criminal record hit
	•	County search
	•	Employment verification
	•	Education verification

Each record should show:
	•	Status indicator
	•	Risk flag
	•	Jurisdiction
	•	Date

⸻

Center Panel – Record Details

When a record is selected, display:

Criminal Record Details

Fields:
	•	Offense Type
	•	Charge Description
	•	Disposition
	•	Case Date
	•	Jurisdiction
	•	Severity Level

Add a risk indicator badge such as:

Low Risk
Moderate Risk
High Risk

⸻

Right Panel – AI Adjudication Assistant

Add a panel titled:

AI Decision Support

This panel should analyze the selected record and provide:

AI Summary
A short natural language explanation of the record.

Example:

“This offense occurred 7 years ago and falls outside the employer’s adjudication lookback period.”

⸻

AI Recommendations Section

Include AI-generated insights such as:

Policy Alignment

“Based on the employer’s hiring policy, this offense is not disqualifying.”

Risk Assessment

“Low risk based on offense type and time elapsed.”

Suggested Outcome

Eligible
Needs Review
Potential Disqualification

Display these as selectable recommendation cards.

⸻

AI Explanation Section

Add a collapsible section titled:

Why this recommendation?

Show AI reasoning such as:
	•	Offense date compared to policy lookback window
	•	Employer policy match
	•	Jurisdiction compliance
	•	Severity scoring

⸻

Adjudicator Actions

Below the AI recommendations add buttons:

Approve Candidate
Send for Further Review
Disqualify Candidate
Request More Information

Include a comment field titled:

Adjudicator Notes

⸻

AI Interaction Feature

Add a chat-style input box labeled:

Ask AI about this record

Example prompts:

“Does this offense violate the employer’s policy?”

“What factors influenced this recommendation?”

⸻

Design Style

Use a clean enterprise design system style similar to:
	•	Salesforce Lightning
	•	Atlassian products
	•	First Advantage ELEMENTS design system

Use:
	•	card based layout
	•	status badges
	•	subtle risk color indicators
	•	structured tables for records

The interface should look professional, compliance-focused, and audit-friendly.

⸻

Optional Interaction

Include a prototype interaction where:

Selecting a different record updates:
	•	AI summary
	•	AI recommendation
	•	Risk indicator
