type Material = { label: string; url: string };

interface TeachingEntry {
  id: string;
  title: string;
  term: string;
  description: string[];
  programs?: { name: string; semester: number; code: string; credits?: number; lecture: number; tutorial: number; practical: number }[];
  slideSection?: string;
  slides?: Material[];
  slidesFolder?: string;
  courseFiles?: Material[];
  materials: Material[];
}

export const teachingSections: { title: string; entries: TeachingEntry[] }[] = [
  {
    title: "University courses",
    entries: [
      {
        id: "artificial-intelligence",
        title: "Artificial Intelligence",
        term: "Year 3 · Semesters 5 and 6",
        description: [
          "Students learn how a computer can choose an action, reason with incomplete information and learn from examples. They compare search algorithms for finding a path, use logic and probability to represent knowledge, and evaluate predictions from machine learning models. The course also covers neural networks and the ethical implications of AI.",
        ],
        programs: [
          { name: "Electronics, Communication and Information Engineering", semester: 5, code: "ENCT 305", credits: 3, lecture: 3, tutorial: 1, practical: 1.5 },
          { name: "Computer Engineering", semester: 6, code: "ENCT 351", credits: 3, lecture: 3, tutorial: 1, practical: 3 },
        ],
        slideSection: "Artificial Intelligence (BCT & BEI)",
        slides: [
          { label: "Introduction to AI", url: "https://docs.google.com/presentation/d/1AHEAzehhmbLU77LVjfYbHvai4hjR6swH-XNeaoULU3c/edit?usp=drivesdk" },
          { label: "Problem Solving and Search", url: "https://docs.google.com/presentation/d/1qcQBpBIYu1fhP6RM708XhYzFIMza6kGRywfIE3LD0pM/edit?usp=drivesdk" },
          { label: "Knowledge Representation and Probabilistic Reasoning", url: "https://docs.google.com/presentation/d/1rSv1ttPDNYiHE-HMWMsrIkkuv10M08QeLbSgMasK9AE/edit?usp=drivesdk" },
          { label: "Machine Learning Foundations", url: "https://docs.google.com/presentation/d/1sTS7zC1XCtuxi8O5WZ_pGgpMENBrXH3ge0bEgCAnFsA/edit?usp=drivesdk" },
          { label: "Neural Networks and Deep Learning", url: "https://docs.google.com/presentation/d/12k2pE-5yiQEUzzCAielcCxIWhGhseD5DqKgPb3VmeFA/edit?usp=drivesdk" },
          { label: "AI Applications", url: "https://docs.google.com/presentation/d/1Bn5wNDFrf5nIYFmslaX-0H3lrPBfTT5xz_jat_vxzZY/edit?usp=drivesdk" },
          { label: "Emerging Trends", url: "https://docs.google.com/presentation/d/1UWTK-kXQT4RYrNYsUEwwHMZP_qJudsmHtJJPOb1Khoo/edit?usp=drivesdk" },
        ],
        slidesFolder: "https://drive.google.com/drive/folders/1OgcoCMTeZnvjsNEywJur4DBnnI0ZOoYT",
        courseFiles: [
          { label: "All course files", url: "https://github.com/UkeshThapa/engineering-courses/tree/HEAD/artificial-intelligence" },
          { label: "BCT micro-syllabus", url: "https://github.com/UkeshThapa/engineering-courses/blob/HEAD/artificial-intelligence/bct/BE_AI_BCT_Micro-syllabus_V2.0.docx" },
          { label: "BEI micro-syllabus", url: "https://github.com/UkeshThapa/engineering-courses/blob/HEAD/artificial-intelligence/bei/BE_AI_BEI_Micro-syllabus_V2.0.pdf" },
          { label: "Computer Engineering lab notebooks", url: "https://github.com/UkeshThapa/engineering-courses/tree/HEAD/artificial-intelligence/bct/Lab" },
          { label: "Electronics Engineering programming exercises", url: "https://github.com/UkeshThapa/engineering-courses/tree/HEAD/artificial-intelligence/bei/projects" },
          { label: "Multi-agent simulation", url: "https://github.com/UkeshThapa/engineering-courses/tree/HEAD/artificial-intelligence/bei/multi-agents" },
          { label: "N-gram notebook", url: "https://github.com/UkeshThapa/engineering-courses/blob/HEAD/artificial-intelligence/bei/Extra/statistical_approach/n_gram.ipynb" },
          { label: "Shared AI labs", url: "https://github.com/UkeshThapa/engineering-courses/tree/HEAD/artificial-intelligence/labs" },
          { label: "Chapter slides (PDF)", url: "https://github.com/UkeshThapa/engineering-courses/tree/HEAD/artificial-intelligence/bct/slides" },
          { label: "Electronics Engineering slides (PDF)", url: "https://github.com/UkeshThapa/engineering-courses/tree/HEAD/artificial-intelligence/bei/slide" },
          { label: "Archived lecture materials", url: "https://github.com/UkeshThapa/engineering-courses/tree/HEAD/artificial-intelligence/archive" },
        ],
        materials: [
          {
            label: "Computer Engineering syllabus (PDF)",
            url: "https://portal.tu.edu.np/downloads/ENCT351ARTIFICIALINTELLIGEN_2026_04_25_10_00_45.pdf",
          },
          {
            label: "Electronics Engineering curriculum and syllabus",
            url: "https://tcioe.edu.np/syllabus/bachelor/electronics-communication-information-engineering",
          },
        ],
      },
      {
        id: "python-programming-for-data-science",
        title: "Python Programming for Data Science",
        term: "Year 3 · Semester 5 · Elective",
        description: [
          "Students learn Python by investigating a dataset. They use loops, functions and collections to read records, NumPy to calculate summaries, and pandas to clean missing values and group observations. For the mini-project, each student chooses a dataset and explains a finding with a chart made in Matplotlib or Seaborn.",
        ],
        programs: [
          { name: "Electronics, Communication and Information Engineering", semester: 5, code: "ENCT 329", lecture: 3, tutorial: 2, practical: 1 },
        ],
        slideSection: "Python for Data Science",
        slides: [
          { label: "Introduction to Python", url: "https://docs.google.com/presentation/d/1hQyxTmCmSxYV_UXHmOwUzbtY6JaPDaFJsC8KfaZydGs/edit?usp=drivesdk" },
          { label: "Foundations of Data Science", url: "https://docs.google.com/presentation/d/1-shFiF920_0Ng9XhQQ0Fn2fUMcfyfhfX2EYswy3b5MA/edit?usp=drivesdk" },
        ],
        slidesFolder: "https://drive.google.com/drive/folders/1t6TQUD-xHBCsp6AQRN8hxqWMcbhn663h",
        courseFiles: [
          { label: "All course files", url: "https://github.com/UkeshThapa/engineering-courses/tree/HEAD/python-for-data-science" },
          { label: "Chapter 1 notebook", url: "https://github.com/UkeshThapa/engineering-courses/blob/HEAD/python-for-data-science/begin/chapter%201/basic.ipynb" },
          { label: "Practice script", url: "https://github.com/UkeshThapa/engineering-courses/blob/HEAD/python-for-data-science/begin/chapter%201/test.py" },
          { label: "Environment example", url: "https://github.com/UkeshThapa/engineering-courses/tree/HEAD/python-for-data-science/environments%20in%20pythons/myprojects" },
        ],
        materials: [
          {
            label: "Python Programming for Data Science syllabus (PDF)",
            url: "/teaching/enct-329-syllabus.pdf",
          },
          {
            label: "Course overview slides (PPTX)",
            url: "/teaching/enct-329-overview.pptx",
          },
          {
            label: "Python basics notebook on GitHub",
            url: "https://github.com/UkeshThapa/Python-for-Data-science/blob/main/python_basics.ipynb",
          },
        ],
      },
      {
        id: "web-application-programming",
        title: "Web Application Programming",
        term: "Year 3 · Semester 5",
        description: [
          "Students trace what happens when someone submits a form in a browser. They build the page with HTML and CSS, handle input with JavaScript and React, and use Django to validate the request and save it to a database. They also learn how an API connects the browser to the server and how to protect user sessions.",
        ],
        programs: [
          { name: "Computer Engineering", semester: 5, code: "ENCT 302", credits: 3, lecture: 3, tutorial: 1, practical: 3 },
        ],
        slideSection: "Web Application Programming",
        slides: [
          { label: "Web Technology", url: "https://docs.google.com/presentation/d/1F4cwHC3Mz4ms0tE73v3tD1JrLpgS0DAoyzec5lkKJAY/edit?usp=drivesdk" },
          { label: "JavaScript and Client-Side Programming", url: "https://docs.google.com/presentation/d/1O8JwFnHgJ6gJUpvwOJDrsp0rRJHx-5tRd4bshaET9K0/edit?usp=drivesdk" },
          { label: "Server-Side Web Programming", url: "https://docs.google.com/presentation/d/1p_SwzosyDZAoD5R8OOjsKElW4JiA3rjkGuKm-zLznPQ/edit?usp=drivesdk" },
          { label: "Web Services & APIs", url: "https://docs.google.com/presentation/d/13t2MNmOV3qmZlBmow4jkWlIHQanDYyLdAIvs0hWGtd0/edit?usp=drivesdk" },
          { label: "Web Application Security", url: "https://docs.google.com/presentation/d/1Cbo0ky7rrSuDKJEe3S9R7_2qwUYQoEUjv-zc2O9sPIY/edit?usp=drivesdk" },
          { label: "Web Application Deployment and Modern Trends", url: "https://docs.google.com/presentation/d/10t5lptqOaAFZldBdTVkjn8Uv2IfpiJLfZUtRJ7XkoiU/edit?usp=drivesdk" },
        ],
        slidesFolder: "https://drive.google.com/drive/folders/1bOklTTesB0vxrv-aSKqD09mJv8_mMP2i",
        courseFiles: [
          { label: "All course files", url: "https://github.com/UkeshThapa/engineering-courses/tree/HEAD/web-application-programming" },
          { label: "Syllabus", url: "https://github.com/UkeshThapa/engineering-courses/blob/HEAD/web-application-programming/syllabi/web_technology.pdf" },
          { label: "Micro-syllabus", url: "https://github.com/UkeshThapa/engineering-courses/blob/HEAD/web-application-programming/syllabi/micro_web_technology.pdf" },
          { label: "Worked examples", url: "https://github.com/UkeshThapa/engineering-courses/tree/HEAD/web-application-programming/examples" },
          { label: "Sample exam questions", url: "https://github.com/UkeshThapa/engineering-courses/blob/HEAD/web-application-programming/sample-questions/Sample%20question%20_%20Chapter%202.pdf" },
          { label: "HTML, CSS, and Bootstrap", url: "https://github.com/UkeshThapa/engineering-courses/tree/HEAD/web-application-programming/assessments/Chapter%201" },
          { label: "Signup form", url: "https://github.com/UkeshThapa/engineering-courses/tree/HEAD/web-application-programming/assessments/Chapter%201/signup_page" },
          { label: "Bootstrap grid", url: "https://github.com/UkeshThapa/engineering-courses/blob/HEAD/web-application-programming/assessments/Chapter%201/Bootstrap/bootstrap_grid.html" },
          { label: "JavaScript and React", url: "https://github.com/UkeshThapa/engineering-courses/tree/HEAD/web-application-programming/assessments/Chapter%202" },
          { label: "DOM events", url: "https://github.com/UkeshThapa/engineering-courses/tree/HEAD/web-application-programming/assessments/Chapter%202/eventhandler" },
          { label: "Promises", url: "https://github.com/UkeshThapa/engineering-courses/tree/HEAD/web-application-programming/assessments/Chapter%202/promise" },
          { label: "React student dashboard", url: "https://github.com/UkeshThapa/engineering-courses/tree/HEAD/web-application-programming/assessments/Chapter%202/studentDashboard" },
          { label: "Django", url: "https://github.com/UkeshThapa/engineering-courses/tree/HEAD/web-application-programming/assessments/Chapter%203/Django" },
          { label: "Template examples", url: "https://github.com/UkeshThapa/engineering-courses/tree/HEAD/web-application-programming/assessments/Chapter%203/Django/test/templates/App" },
          { label: "Student dashboard app", url: "https://github.com/UkeshThapa/engineering-courses/tree/HEAD/web-application-programming/assessments/Chapter%203/Django/my_project/studentdashboard" },
        ],
        materials: [
          {
            label: "Web Application Programming syllabus (PDF)",
            url: "https://portal.tu.edu.np/downloads/2025_11_12_13_08_52.pdf",
          },
          {
            label: "Computer Engineering credit schedule",
            url: "https://tcioe.edu.np/syllabus/bachelor/computer-engineering",
          },
        ],
      },
    ],
  },
  {
    title: "Summer training",
    entries: [
      {
        id: "summer-machine-learning",
        title: "Summer Machine Learning Training",
        term: "Summer · 15 weeks",
        description: [
          "Students start with Python, NumPy and pandas, then use Matplotlib and Seaborn to explore patterns in a dataset. Probability, statistics and linear algebra help them understand variation and decide which features to give a model.",
          "They use linear regression to predict a number, compare logistic regression and support vector machines for classification, and build a convolutional neural network in PyTorch.",
        ],
        materials: [
          {
            label: "Summer ML Training code and notebooks on GitHub",
            url: "https://github.com/UkeshThapa/Summer-ML-Training",
          },
        ],
      },
    ],
  },
  {
    title: "Workshops",
    entries: [
      {
        id: "latex-workshop",
        title: "LaTeX Workshop",
        term: "9 days · Years 1–4 · Civil, Electrical and Electronics Engineering",
        description: [
          "Students learn to write an engineering report in LaTeX. They organize sections, generate a table of contents, typeset equations and add tables, figures and code listings. They also learn how to cite sources and build a bibliography.",
        ],
        materials: [
          {
            label: "View slides",
            url: "https://docs.google.com/presentation/d/12VsGIK46s9ubKbgh4tFwIx29DSAG_M3s7WjdRA1OPK4/edit?usp=sharing",
          },
          {
            label: "Download slides (PDF)",
            url: "https://docs.google.com/presentation/d/12VsGIK46s9ubKbgh4tFwIx29DSAG_M3s7WjdRA1OPK4/export/pdf",
          },
          {
            label: "Download slides (PPTX)",
            url: "https://docs.google.com/presentation/d/12VsGIK46s9ubKbgh4tFwIx29DSAG_M3s7WjdRA1OPK4/export/pptx",
          },
        ],
      },
    ],
  },
  {
    title: "Talks",
    entries: [
      {
        id: "introduction-to-generative-ai",
        title: "Introduction to Generative AI",
        term: "Nepcode Technologies",
        description: [
          "For developers, QA engineers, and undergraduate CSIT and engineering students, I explained how language models generate text. A retrieval-augmented generation demo showed how a model can look up information in a set of documents before answering a question.",
        ],
        materials: [
          {
            label: "View slides",
            url: "https://docs.google.com/presentation/d/1hK1Sm2vsJVxRZVq-yFTyfxd2NbK8xcDCt1bUisi-IDo/edit?usp=sharing",
          },
          {
            label: "Download slides (PDF)",
            url: "https://docs.google.com/presentation/d/1hK1Sm2vsJVxRZVq-yFTyfxd2NbK8xcDCt1bUisi-IDo/export/pdf",
          },
        ],
      },
      {
        id: "life-with-agents",
        title: "Life with Agents",
        term: "Rotaract Yala · District 3292",
        description: [
          "I introduced AI agents to students from secondary school through undergraduate study. Drawing on my own path from programming to AI, I used a portfolio website example to show how an agent can take a written request and turn it into a working page.",
        ],
        materials: [
          {
            label: "View slides",
            url: "https://docs.google.com/presentation/d/11Z4VDmwKcMlnQY0mT9nFACMkHeLHC1_i4ChK3HTie7I/edit?usp=sharing",
          },
          {
            label: "Download slides (PDF)",
            url: "https://docs.google.com/presentation/d/11Z4VDmwKcMlnQY0mT9nFACMkHeLHC1_i4ChK3HTie7I/export/pdf",
          },
        ],
      },
    ],
  },
];
