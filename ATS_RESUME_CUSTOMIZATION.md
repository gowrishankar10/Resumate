# ATS-Optimized Resume Customization API

## Overview

This feature allows you to customize a resume based on a specific job description, optimizing it for ATS (Applicant Tracking System) compatibility.

## API Endpoint

**POST** `/api/ai/customize-resume`

### Authentication
Requires authenticated user (NextAuth session)

### Request Body

```json
{
  "jobDescription": "Full job description text here...",
  "userProfile": {
    "name": "John Doe",
    "title": "Software Engineer",
    "location": "San Francisco, CA",
    "contact": {
      "email": "john@example.com",
      "phone": "+1-234-567-8900",
      "linkedin": "linkedin.com/in/johndoe"
    },
    "summary": "Current resume summary...",
    "skills": ["JavaScript", "React", "Node.js"],
    "experience": [
      {
        "company": "Tech Corp",
        "role": "Senior Developer",
        "start": "2020-01",
        "end": "Present",
        "description": "Worked on various projects..."
      }
    ],
    "projects": [
      {
        "name": "Project Name",
        "description": "Project description",
        "technologies": ["React", "Node.js"]
      }
    ],
    "education": [
      {
        "degree": "BS Computer Science",
        "school": "University Name",
        "year": "2018"
      }
    ]
  }
}
```

### Response

```json
{
  "header": {
    "name": "John Doe",
    "title": "Senior Software Engineer",
    "location": "San Francisco, CA",
    "contact": ["john@example.com", "+1-234-567-8900", "linkedin.com/in/johndoe"]
  },
  "summary": "Tailored summary highlighting JD keywords and achievements...",
  "skills": ["JavaScript", "React", "Node.js", "TypeScript", "AWS"],
  "experience": [
    {
      "company": "Tech Corp",
      "role": "Senior Software Engineer",
      "start": "2020-01",
      "end": "Present",
      "bullets": [
        "Led development of scalable web applications using React and Node.js",
        "Improved application performance by 40% through optimization techniques",
        "Mentored team of 5 junior developers in best practices"
      ]
    }
  ],
  "projects": [
    {
      "name": "Project Name",
      "one_liner": "Brief project description",
      "technologies": ["React", "Node.js"],
      "impact": "Impact description"
    }
  ],
  "education": [
    {
      "degree": "BS Computer Science",
      "school": "University Name",
      "year": "2018"
    }
  ],
  "match_score": 85
}
```

## Features

- **Keyword Optimization**: Extracts and matches keywords from job description
- **ATS-Friendly Format**: Structured JSON output compatible with ATS systems
- **Action-Oriented Bullets**: Uses strong action verbs and quantifiable metrics
- **Match Score**: Calculates 0-100 score indicating how well the resume matches the JD
- **Smart Tailoring**: Rewrites experience, skills, and summary to align with job requirements

## Usage Example

```typescript
const response = await fetch('/api/ai/customize-resume', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    jobDescription: jobDescriptionText,
    userProfile: currentResumeData
  })
});

const customizedResume = await response.json();
console.log(`Match Score: ${customizedResume.match_score}%`);
```

## Integration with Resume Builder

This API can be integrated into the resume builder UI to:
1. Add a "Customize for Job" button
2. Allow users to paste a job description
3. Generate and preview the customized resume
4. Allow users to accept/reject changes
5. Save the customized version as a new resume

## Notes

- Uses GPT-4o-mini for cost-effective processing
- Requires `OPENAI_API_KEY` environment variable
- Each bullet point is limited to ≤20 words
- Match score is calculated based on keyword overlap between JD and resume

