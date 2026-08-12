"""
Generate ProCode mini project documentation from the KNUST template.
Preserves cover-page logos and inserts a Word TOC field linked to headings.
"""

from __future__ import annotations

import shutil
from copy import deepcopy
from pathlib import Path

from docx import Document
from docx.enum.text import WD_BREAK
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

SCRIPT_DIR = Path(__file__).resolve().parent
TEMPLATE = SCRIPT_DIR / "Mini_project_template.docx"
INSPECT_DIR = SCRIPT_DIR / "_template_inspect"
OUTPUT = SCRIPT_DIR.parent / "ProCode.docx"

STUDENT_NAME = "Anim Anthony Kofi"
INDEX_NUMBER = "8995623"
SUPERVISOR = "Prof. Yaw Missah"
PROJECT_TITLE = (
    "ProCode: An Interactive Gamified Web-Based Coding Playground "
    "for Multi-Language Programming Education"
)


def delete_paragraph(paragraph) -> None:
    element = paragraph._element
    element.getparent().remove(element)


def add_toc_field(paragraph) -> None:
    """Insert Word TOC field (update in Word: right-click TOC -> Update Field)."""
    run = paragraph.add_run()
    r = run._r

    begin = OxmlElement("w:fldChar")
    begin.set(qn("w:fldCharType"), "begin")
    r.append(begin)

    instr = OxmlElement("w:instrText")
    instr.set(qn("xml:space"), "preserve")
    instr.text = r' TOC \o "1-3" \h \z \u '
    r.append(instr)

    separate = OxmlElement("w:fldChar")
    separate.set(qn("w:fldCharType"), "separate")
    r.append(separate)

    end = OxmlElement("w:fldChar")
    end.set(qn("w:fldCharType"), "end")
    r.append(end)


def set_paragraph_text(paragraph, text: str) -> None:
    for run in paragraph.runs:
        run.text = ""
    if paragraph.runs:
        paragraph.runs[0].text = text
    else:
        paragraph.add_run(text)


def add_heading(doc: Document, text: str, level: int = 1):
    style = "Heading 1" if level == 1 else "Heading 2"
    return doc.add_paragraph(text, style=style)


def add_body(doc: Document, text: str):
    return doc.add_paragraph(text, style="Body Text")


def add_list_item(doc: Document, text: str):
    return doc.add_paragraph(text, style="List Paragraph")


def add_blank(doc: Document):
    return doc.add_paragraph("", style="Body Text")


def build_content(doc: Document) -> None:
    add_heading(doc, "DECLARATION", 1)
    add_body(
        doc,
        "Except for appropriately acknowledged specific references, I affirm that this work "
        "stems from my own research and has not been submitted, either in part or whole, for "
        "any other degree elsewhere.",
    )
    add_blank(doc)
    add_body(doc, "Signature _________________________    Date _________________________ (Candidate)")
    add_blank(doc)
    add_body(doc, "Signature _________________________    Date _________________________ (Supervisor)")

    add_heading(doc, "ACKNOWLEDGEMENT", 1)
    add_body(
        doc,
        "I express my gratitude to the Almighty God for granting me the strength and wisdom to "
        "successfully complete this project.",
    )
    add_body(
        doc,
        f"I also extend heartfelt appreciation to my project supervisor, {SUPERVISOR}, for "
        "providing guidance, constructive feedback, and support throughout the development of "
        "this project.",
    )
    add_body(
        doc,
        "I also want to extend a special thank you to the lecturers and colleagues of the "
        "Faculty of Physical and Computational Sciences who supported me during this period.",
    )

    add_heading(doc, "DEDICATION", 1)
    add_body(
        doc,
        f"I dedicate this project to my supervisor, {SUPERVISOR}. May God Almighty reward him abundantly.",
    )

    add_heading(doc, "ABSTRACT", 1)
    add_body(
        doc,
        "Learning to program effectively requires more than reading theory; learners need immediate "
        "feedback, structured practice, and motivation to stay consistent. Many existing platforms "
        "either focus heavily on gamification with limited depth, or provide powerful editors without "
        "guided curricula. ProCode addresses this gap by combining a structured, multi-language "
        "curriculum with an in-browser code editor, secure multi-language code execution, and "
        "gamified progress tracking.",
    )
    add_body(
        doc,
        "ProCode is a full-stack web application built with React 18 and Vite on the frontend, "
        "Supabase (PostgreSQL, Authentication, Edge Functions) on the backend, and the Piston code "
        "execution engine for sandboxed running of user code in languages such as JavaScript, Python, "
        "Java, C++, Go, Rust, Ruby, and Swift. Key features include interactive lessons with multiple "
        "question types, a dedicated code playground with live console output and HTML/CSS preview, "
        "daily and weekly quests, XP and league-based leaderboards, user profiles, achievements, "
        "referrals, an admin panel for content management, and optional Android deployment via Capacitor.",
    )
    add_body(
        doc,
        "The system was designed using modular architecture, Row Level Security for data protection, "
        "and edge functions to proxy code execution safely. Testing confirmed that authentication, "
        "lesson progression, code execution, and gamification mechanics function as intended. ProCode "
        "demonstrates how modern web technologies can deliver an engaging, scalable programming "
        "education platform suitable for self-paced and institutional use.",
    )

    # CHAPTER ONE
    add_heading(doc, "CHAPTER ONE", 1)
    add_heading(doc, "INTRODUCTION", 1)

    add_heading(doc, "Problem Statement", 2)
    add_body(
        doc,
        "Many programming learners face fragmented tools, low engagement, limited hands-on practice, "
        "local setup friction, and weak progress visibility. Tutorials, editors, and progress tracking "
        "are often spread across different services. Without motivation systems such as streaks, quests, "
        "and rankings, learners abandon courses early. Theory-heavy resources provide insufficient "
        "interactive coding exercises, and installing compilers locally discourages beginners.",
    )
    add_body(
        doc,
        "There is a need for an integrated platform that offers guided lessons, secure in-browser code "
        "execution, and gamification in a single cohesive application.",
    )

    add_heading(doc, "Project Aims", 2)
    add_body(doc, "A gamified interactive coding playground for programming education is needed:")
    add_list_item(doc, "to provide structured multi-language programming curricula.")
    add_list_item(doc, "to enable secure in-browser code execution with immediate feedback.")
    add_list_item(doc, "to motivate learners through quests, streaks, leagues, and leaderboards.")

    add_heading(doc, "Project objectives:", 2)
    add_heading(doc, "Main Objective", 2)
    add_body(
        doc,
        "The main objective of this project is to design and implement ProCode, an interactive, "
        "gamified web-based coding playground that supports multi-language programming education "
        "with secure code execution and user progress tracking.",
    )

    add_heading(doc, "Specific Objectives", 2)
    add_list_item(doc, "To develop a responsive web frontend using React, Vite, Tailwind CSS, and Shadcn UI.")
    add_list_item(doc, "To implement user authentication, profiles, and secure data storage using Supabase.")
    add_list_item(doc, "To design a curriculum structure (languages, units, lessons, questions) with multiple challenge types.")
    add_list_item(doc, "To integrate a code playground and lesson code-runner with sandboxed execution via Edge Functions and Piston.")
    add_list_item(doc, "To implement gamification features including XP, quests, streaks, leagues, and achievements.")
    add_list_item(doc, "To build an admin interface for managing curriculum, quests, leagues, and shop content.")
    add_list_item(doc, "To test the system and evaluate its usability and correctness.")

    add_heading(doc, "Scope of project", 2)
    add_body(
        doc,
        "The scope includes a web application with user registration, multi-language learning paths, "
        "a code playground, gamification (quests, XP, gems, hearts, leagues, leaderboards, achievements), "
        "social features, referrals, an admin panel, and an optional Android wrapper via Capacitor. "
        "Out of scope are native iOS development, real-time collaborative pair programming, AI tutoring, "
        "and formal examination proctoring.",
    )

    add_heading(doc, "Limitations of the project", 2)
    add_body(
        doc,
        "The system depends on external Piston infrastructure for several languages, which introduces "
        "network latency. Full collaborative coding, AI-powered hints, and offline lesson caching are "
        "not implemented and are recommended for future enhancement.",
    )

    add_heading(doc, "Approach to Project summary of methodology", 2)
    add_body(
        doc,
        "Agile development methodology, typified by iterative cycles of planning, development, testing, "
        "and review, was applied to the project. Requirements were gathered from comparable e-learning "
        "and coding platforms. The frontend was developed with React and Vite, the backend with "
        "Supabase, and code execution was integrated through Deno edge functions proxying to Piston. "
        "Each module was tested incrementally before final integration and deployment.",
    )

    # CHAPTER TWO
    add_heading(doc, "CHAPTER TWO", 1)
    add_heading(doc, "REVIEW OF LITERATURE AND TOOLS", 1)

    add_heading(doc, "Literature Review", 2)
    add_body(
        doc,
        "Online programming platforms such as Codecademy, freeCodeCamp, LeetCode, HackerRank, and Replit "
        "have shaped how programming is taught online. Common features include syntax-highlighted editors, "
        "automated grading, and community rankings. Research on gamification in education suggests that "
        "points, badges, leaderboards, and streaks can improve engagement when aligned with learning outcomes.",
    )
    add_body(
        doc,
        "Executing untrusted user code requires sandboxing. Approaches include client-side restricted "
        "JavaScript execution, container-based engines such as Piston, and cloud functions acting as "
        "secure proxies. ProCode combines structured curricula inspired by Codecademy, execution "
        "capabilities similar to Replit, and engagement mechanics inspired by Duolingo-style applications.",
    )

    add_heading(doc, "Background Review", 2)
    add_body(
        doc,
        "Modern web development stacks enable rich browser-based IDEs without local compiler installation. "
        "React provides component-based UI development; Supabase offers authentication, PostgreSQL databases, "
        "Row Level Security, and serverless edge functions; Piston provides multi-language sandboxed execution "
        "in isolated containers. Together these technologies support scalable educational coding platforms.",
    )

    add_heading(doc, "Review of Existing Applications", 2)
    add_body(
        doc,
        "Codecademy offers guided paths with polished UX but limited customization. Replit provides full "
        "IDE and collaboration but is less curriculum-focused. Duolingo-style apps excel at gamification "
        "but often lack programming depth. Local IDEs offer full language features but require significant "
        "setup. ProCode aims to integrate structured learning, sandboxed execution, and gamification on "
        "an open, extensible stack.",
    )

    add_heading(doc, "Problem Identification", 2)
    add_body(
        doc,
        "Existing solutions often treat curriculum, code execution, and motivation as separate concerns. "
        "Learners must switch between tutorial sites, online judges, and progress trackers. Institutions "
        "lack customizable platforms that combine all three. ProCode addresses this integration gap.",
    )

    add_heading(doc, "Project Evaluation", 2)
    add_heading(doc, "System Functionalities", 2)
    add_body(doc, "ProCode will perform the following functions:")
    add_list_item(doc, "Users can register, log in, and manage profiles from any browser.")
    add_list_item(doc, "Learners can browse languages, units, and lessons with multiple question types.")
    add_list_item(doc, "Users can write and run code in a playground with console output and HTML/CSS preview.")
    add_list_item(doc, "The system tracks XP, streaks, quests, leagues, achievements, and referrals.")
    add_list_item(doc, "Administrators can manage curriculum, quests, shop items, and league configuration.")

    add_heading(doc, "Results", 2)
    add_body(
        doc,
        "When successfully developed, tested, and deployed, users can create accounts, complete lessons, "
        "run code in multiple languages, compete on leaderboards, and administrators can manage platform "
        "content through a protected admin panel.",
    )

    add_heading(doc, "Software Development Model", 2)
    add_body(
        doc,
        "The project followed an Agile development methodology with iterative cycles of planning, "
        "development, testing, and review. Requirements gathering identified user needs from existing "
        "platforms. Development proceeded in sprints covering authentication, curriculum, playground, "
        "gamification, and admin modules. Testing included unit tests with Vitest and manual functional "
        "testing. Deployment targets static hosting for the frontend and managed Supabase services for the backend.",
    )

    # CHAPTER THREE
    add_heading(doc, "CHAPTER THREE", 1)
    add_heading(doc, "REQUIREMENTS SPECIFICATIONS", 1)

    add_heading(doc, "Requirements Gathering", 2)
    add_body(
        doc,
        "Requirements were derived from analysis of existing programming education platforms, supervisor "
        "guidance, and the intended user roles (learner and administrator). Functional requirements "
        "cover authentication, curriculum delivery, code execution, gamification, and administration. "
        "Non-functional requirements address security, performance, usability, scalability, and maintainability.",
    )

    add_heading(doc, "Functional Requirements", 2)
    add_list_item(doc, "User registration, login, onboarding, and profile management.")
    add_list_item(doc, "Curriculum browsing: languages, units, lessons, and questions.")
    add_list_item(doc, "Lesson completion with MCQ, fill-blank, drag-order, and code-runner challenges.")
    add_list_item(doc, "Progress tracking with XP, partial progress, and lesson completion records.")
    add_list_item(doc, "Code playground with multi-language execution and HTML/CSS live preview.")
    add_list_item(doc, "Projects gallery showcasing sample code per language.")
    add_list_item(doc, "Daily and weekly quests with gem rewards.")
    add_list_item(doc, "Leagues, leaderboards, achievements, shop, and referral system.")
    add_list_item(doc, "Admin panel for curriculum, quests, shop, and league management.")

    add_heading(doc, "Non-Functional Requirements", 2)
    add_list_item(doc, "Security: Row Level Security on user data; sandboxed code execution.")
    add_list_item(doc, "Usability: Responsive design with accessible Shadcn UI components.")
    add_list_item(doc, "Performance: React Query caching; code size limits on execution requests.")
    add_list_item(doc, "Scalability: Serverless edge functions and stateless Piston execution.")
    add_list_item(doc, "Maintainability: Modular hooks, SQL migrations, and typed Supabase client.")

    add_heading(doc, "Development Requirements", 2)
    add_body(doc, "Content and user data are stored in PostgreSQL via Supabase. The frontend uses React with Vite. Edge functions use Deno/TypeScript. Code execution uses the Piston API.")

    add_heading(doc, "System requirement", 2)
    table = doc.add_table(rows=9, cols=2)
    rows = [
        ("Software Requirement", "Specification"),
        ("Operating System", "Windows 10/11, macOS, or Linux"),
        ("Frontend Framework", "React 18 with Vite"),
        ("Backend", "Supabase (PostgreSQL, Auth, Edge Functions)"),
        ("Code Execution", "Piston API via Supabase Edge Functions"),
        ("IDE", "Visual Studio Code"),
        ("Package Manager", "npm"),
        ("Browser", "Google Chrome, Mozilla Firefox, Microsoft Edge"),
        ("Hardware – RAM", "Minimum 4 GB (8 GB recommended)"),
    ]
    for i, (a, b) in enumerate(rows):
        table.rows[i].cells[0].text = a
        table.rows[i].cells[1].text = b

    # CHAPTER FOUR
    add_heading(doc, "CHAPTER FOUR", 1)
    add_heading(doc, "SYSTEM DESIGN AND METHODOLOGY", 1)

    add_heading(doc, "Design", 2)
    add_body(
        doc,
        "ProCode follows a three-tier architecture. The presentation tier is a React single-page application "
        "with Monaco and CodeMirror editors. The application tier comprises Supabase Auth, PostgreSQL with "
        "Row Level Security, and Deno edge functions. The execution tier uses the Piston API for sandboxed "
        "multi-language code running.",
    )
    add_body(doc, "The system consists of two primary modules:")
    add_list_item(doc, "Learner Module: curriculum, playground, quests, leaderboard, profile, and social features.")
    add_list_item(doc, "Admin Module: curriculum management, quests, shop, leagues, and content seeding.")

    add_body(doc, "Key database entities include profiles, languages, units, lessons, questions, lesson_progress, daily_quests, user_quest_progress, leagues, league_history, achievements, language_projects, study_sessions, and streak_history.")

    add_heading(doc, "Logical Diagrams", 2)
    add_body(
        doc,
        "Fig 4.1 System Architecture: Browser (React + Vite) communicates via HTTPS with Supabase (Auth, "
        "PostgreSQL, Edge Functions). Edge functions code-playground and run-code forward execution "
        "requests to the Piston API for containerized code running.",
    )
    add_body(
        doc,
        "Fig 4.2 Entity Relationship: profiles link to auth.users; languages contain units, which contain "
        "lessons and questions; lesson_progress links users to completed lessons; quests and league tables "
        "track gamification state per user.",
    )

    # CHAPTER FIVE
    add_heading(doc, "CHAPTER FIVE", 1)
    add_heading(doc, "IMPLEMENTATION AND TESTING", 1)

    add_heading(doc, "Development Environment", 2)
    add_body(
        doc,
        "Development used Node.js v18+, Vite for the React frontend, Supabase CLI for migrations and edge "
        "functions, and environment variables VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY for the client. "
        "Supabase secrets include PISTON_API_BASE for the code execution endpoint.",
    )

    add_heading(doc, "Why React and Vite?", 2)
    add_body(
        doc,
        "React provides a component-based architecture suitable for complex interactive UIs such as code "
        "editors and lesson flows. Vite offers fast development server startup and optimized production builds.",
    )

    add_heading(doc, "Why Supabase?", 2)
    add_body(
        doc,
        "Supabase combines PostgreSQL, authentication, Row Level Security, and serverless edge functions "
        "in a managed platform, reducing backend infrastructure overhead while supporting real-time data "
        "and secure user isolation.",
    )

    add_heading(doc, "Why Piston for Code Execution?", 2)
    add_body(
        doc,
        "Piston runs user code in isolated, ephemeral containers supporting many programming languages. "
        "ProCode edge functions validate input and proxy requests to Piston, avoiding direct execution "
        "of untrusted code in the application runtime.",
    )

    add_heading(doc, "Testing Methodology", 2)
    add_heading(doc, "Unit Testing", 2)
    add_body(
        doc,
        "Vitest unit tests cover utilities such as code runner language mapping (codeRunnerLanguage.test.ts) "
        "and admin import logic (adminImport.test.ts).",
    )

    add_heading(doc, "Integration Testing", 2)
    add_body(
        doc,
        "Manual integration testing verified Supabase authentication, lesson progression, edge function code "
        "execution, quest completion, and leaderboard updates across frontend and backend.",
    )

    add_heading(doc, "Deployment", 2)
    add_body(
        doc,
        "The frontend builds to static files via npm run build and deploys to providers such as Vercel or "
        "Netlify. Supabase migrations define schema and RLS policies. Edge functions deploy via Supabase CLI. "
        "Optional Android deployment uses Capacitor (npx cap sync).",
    )

    add_heading(doc, "Summary", 2)
    add_body(
        doc,
        "ProCode was implemented as a modular React application backed by Supabase with secure code execution "
        "through Piston. Core modules include authentication, curriculum delivery, playground, gamification, "
        "and administration.",
    )

    add_heading(doc, "Conclusion", 2)
    add_body(
        doc,
        "The project successfully delivers an integrated programming education platform combining structured "
        "multi-language curricula, a feature-rich code playground, sandboxed execution, and gamified engagement.",
    )

    add_heading(doc, "Recommendations", 2)
    add_list_item(doc, "Integrate AI-assisted hints and error explanation.")
    add_list_item(doc, "Add real-time collaborative editing for pair programming.")
    add_list_item(doc, "Expand offline caching for lessons.")
    add_list_item(doc, "Improve accessibility to meet WCAG guidelines.")
    add_list_item(doc, "Add rate limiting and monitoring on code execution endpoints.")

    add_heading(doc, "References", 2)
    refs = [
        "React Documentation (2024). React. https://react.dev",
        "Supabase Documentation (2024). https://supabase.com/docs",
        "Piston Engine (2024). https://github.com/engineer-man/piston",
        "Vite Documentation (2024). https://vitejs.dev",
        "TanStack Query Documentation (2024). https://tanstack.com/query",
        "Monaco Editor (2024). https://microsoft.github.io/monaco-editor/",
        "Deterding, S., et al. (2011). Gamification: Toward a Definition. CHI 2011.",
        "Tailwind CSS Documentation (2024). https://tailwindcss.com",
        "Capacitor Documentation (2024). https://capacitorjs.com",
    ]
    for ref in refs:
        add_body(doc, ref)


def sync_template_media() -> None:
    """Ensure template embeds cover-page logos from _template_inspect."""
    if not INSPECT_DIR.is_dir():
        return

    import zipfile
    import tempfile

    images = sorted(INSPECT_DIR.glob("*.jpeg"))
    if not images:
        return

    with tempfile.NamedTemporaryFile(suffix=".docx", delete=False) as tmp:
        tmp_path = Path(tmp.name)

    try:
        with zipfile.ZipFile(TEMPLATE, "r") as zin, zipfile.ZipFile(tmp_path, "w") as zout:
            media_names = {img.name: f"word/media/{img.name}" for img in images}
            replaced = set()

            for item in zin.infolist():
                data = zin.read(item.filename)
                if item.filename in media_names.values():
                    img_name = Path(item.filename).name
                    data = (INSPECT_DIR / img_name).read_bytes()
                    replaced.add(img_name)
                zout.writestr(item, data)

            for img in images:
                if img.name not in replaced:
                    zout.writestr(f"word/media/{img.name}", img.read_bytes())

        shutil.move(str(tmp_path), str(TEMPLATE))
    finally:
        if tmp_path.exists():
            tmp_path.unlink(missing_ok=True)


def main() -> None:
    if not TEMPLATE.exists():
        fallback = Path(r"d:\My files\Mini project.docx")
        if fallback.exists():
            shutil.copy2(fallback, TEMPLATE)
        else:
            raise FileNotFoundError(f"Template not found: {TEMPLATE}")

    sync_template_media()

    shutil.copy2(TEMPLATE, OUTPUT)
    doc = Document(str(OUTPUT))

    # Cover page
    set_paragraph_text(doc.paragraphs[9], f"{PROJECT_TITLE} SUBMITTED BY")
    set_paragraph_text(doc.paragraphs[10], f"{STUDENT_NAME}\t{INDEX_NUMBER}")
    set_paragraph_text(doc.paragraphs[21], f"{SUPERVISOR} (Supervisor)")

    # Replace TOC placeholder with field
    toc_para = doc.paragraphs[23]
    set_paragraph_text(toc_para, "Table of Contents")
    add_toc_field(doc.paragraphs[24])

    # Remove old body content from DECLARATION onward
    start_idx = 28
    while len(doc.paragraphs) > start_idx:
        delete_paragraph(doc.paragraphs[start_idx])

    build_content(doc)
    doc.save(str(OUTPUT))
    print(f"Generated: {OUTPUT}")


if __name__ == "__main__":
    main()
