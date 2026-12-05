#!/usr/bin/env python3
"""
Zero-dependency Python 3 ATS-friendly PDF 1.4 generator for Mohamed Reda Ali's CV.

Produces `public/Mohamed-Reda-Ali-CV.pdf` using standard built-in Type 1 Helvetica
fonts, clean selectable reading-order text streams, automatic pagination, and
clickable PDF URI link annotations.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from pathlib import Path
import textwrap

PAGE_WIDTH = 612.0   # US Letter width in points (8.5 in)
PAGE_HEIGHT = 792.0  # US Letter height in points (11 in)
MARGIN_X = 46.0
MARGIN_TOP = 46.0
MARGIN_BOTTOM = 44.0
CONTENT_WIDTH = PAGE_WIDTH - (2 * MARGIN_X)

# Approximate average character width factor for Helvetica at size 1pt
CHAR_WIDTH_REGULAR = 0.515
CHAR_WIDTH_BOLD = 0.545


def pdf_escape(text: str) -> str:
    """Escape characters for PDF literal strings and ensure clean ASCII."""
    safe = (
        text.replace("\u2013", "-")
        .replace("\u2014", "-")
        .replace("\u2019", "'")
        .replace("\u2018", "'")
        .replace("\u201c", '"')
        .replace("\u201d", '"')
        .replace("\u2022", "-")
    )
    safe = safe.encode("ascii", "ignore").decode("ascii")
    return safe.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")


def estimate_text_width(text: str, font_size: float, bold: bool = False) -> float:
    factor = CHAR_WIDTH_BOLD if bold else CHAR_WIDTH_REGULAR
    return len(text) * font_size * factor


def wrap_text(text: str, font_size: float, max_width: float, bold: bool = False) -> list[str]:
    factor = CHAR_WIDTH_BOLD if bold else CHAR_WIDTH_REGULAR
    max_chars = max(24, int(max_width / (font_size * factor)))
    return textwrap.wrap(
        text,
        width=max_chars,
        break_long_words=False,
        break_on_hyphens=False,
    )


@dataclass
class LinkAnnotation:
    x1: float
    y1: float
    x2: float
    y2: float
    uri: str


@dataclass
class PageBuffer:
    commands: list[str] = field(default_factory=list)
    links: list[LinkAnnotation] = field(default_factory=list)


class AtsPdfBuilder:
    def __init__(self) -> None:
        self.pages: list[PageBuffer] = []
        self.y: float = PAGE_HEIGHT - MARGIN_TOP
        self._new_page()

    def _new_page(self) -> None:
        self.pages.append(PageBuffer())
        self.y = PAGE_HEIGHT - MARGIN_TOP

    @property
    def current(self) -> PageBuffer:
        return self.pages[-1]

    def ensure_space(self, needed_height: float) -> None:
        if self.y - needed_height < MARGIN_BOTTOM:
            self._new_page()

    def add_spacer(self, pts: float) -> None:
        self.y -= pts

    def draw_text(
        self,
        x: float,
        y: float,
        text: str,
        font: str = "F1",
        size: float = 9.5,
        rgb: tuple[float, float, float] = (0.12, 0.14, 0.13),
    ) -> None:
        r, g, b = rgb
        escaped = pdf_escape(text)
        self.current.commands.append(
            f"BT /{font} {size:.2f} Tf {r:.3f} {g:.3f} {b:.3f} rg "
            f"1 0 0 1 {x:.2f} {y:.2f} Tm ({escaped}) Tj ET"
        )

    def draw_line(
        self,
        x1: float,
        y1: float,
        x2: float,
        y2: float,
        width: float = 0.75,
        rgb: tuple[float, float, float] = (0.78, 0.82, 0.80),
    ) -> None:
        r, g, b = rgb
        self.current.commands.append(
            f"q {width:.2f} w {r:.3f} {g:.3f} {b:.3f} RG "
            f"{x1:.2f} {y1:.2f} m {x2:.2f} {y2:.2f} l S Q"
        )

    def add_link(self, x: float, y: float, text: str, size: float, uri: str, bold: bool = False) -> None:
        width = min(estimate_text_width(text, size, bold=bold) + 4.0, CONTENT_WIDTH)
        self.current.links.append(
            LinkAnnotation(
                x1=x,
                y1=y - 2.0,
                x2=x + width,
                y2=y + size + 1.5,
                uri=uri,
            )
        )

    def add_header(
        self,
        full_name: str,
        role: str,
        location: str,
        phone: str,
        email: str,
        linkedin_label: str,
        linkedin_url: str,
        github_label: str,
        github_url: str,
    ) -> None:
        # Full name
        self.draw_text(MARGIN_X, self.y, full_name, font="F2", size=20.0, rgb=(0.06, 0.09, 0.08))
        self.y -= 18.0
        # Role + location
        self.draw_text(
            MARGIN_X,
            self.y,
            f"{role}  |  {location}",
            font="F1",
            size=10.5,
            rgb=(0.24, 0.30, 0.27),
        )
        self.y -= 15.0

        # Contact row 1: phone | email
        contact_size = 9.0
        phone_text = f"Phone: {phone}"
        self.draw_text(MARGIN_X, self.y, phone_text, font="F1", size=contact_size)
        self.add_link(MARGIN_X, self.y, phone_text, contact_size, f"tel:{phone}")

        sep_x = MARGIN_X + estimate_text_width(phone_text, contact_size) + 12.0
        self.draw_text(sep_x, self.y, "|", font="F1", size=contact_size, rgb=(0.55, 0.58, 0.57))

        email_x = sep_x + 12.0
        email_text = f"Email: {email}"
        self.draw_text(email_x, self.y, email_text, font="F1", size=contact_size, rgb=(0.08, 0.32, 0.22))
        self.add_link(email_x, self.y, email_text, contact_size, f"mailto:{email}")
        self.y -= 13.0

        # Contact row 2: LinkedIn | GitHub
        li_text = f"LinkedIn: {linkedin_label}"
        self.draw_text(MARGIN_X, self.y, li_text, font="F1", size=contact_size, rgb=(0.08, 0.32, 0.22))
        self.add_link(MARGIN_X, self.y, li_text, contact_size, linkedin_url)

        sep2_x = MARGIN_X + estimate_text_width(li_text, contact_size) + 12.0
        self.draw_text(sep2_x, self.y, "|", font="F1", size=contact_size, rgb=(0.55, 0.58, 0.57))

        gh_x = sep2_x + 12.0
        gh_text = f"GitHub: {github_label}"
        self.draw_text(gh_x, self.y, gh_text, font="F1", size=contact_size, rgb=(0.08, 0.32, 0.22))
        self.add_link(gh_x, self.y, gh_text, contact_size, github_url)
        self.y -= 10.0

        self.draw_line(MARGIN_X, self.y, PAGE_WIDTH - MARGIN_X, self.y, width=1.1, rgb=(0.14, 0.34, 0.24))
        self.y -= 14.0

    def add_section_heading(self, title: str) -> None:
        self.ensure_space(34.0)
        self.draw_text(MARGIN_X, self.y, title.upper(), font="F2", size=10.5, rgb=(0.09, 0.32, 0.22))
        self.y -= 4.5
        self.draw_line(MARGIN_X, self.y, PAGE_WIDTH - MARGIN_X, self.y, width=0.65, rgb=(0.76, 0.82, 0.79))
        self.y -= 13.0

    def add_paragraph(
        self,
        text: str,
        size: float = 9.3,
        leading: float = 13.0,
        indent: float = 0.0,
        font: str = "F1",
        rgb: tuple[float, float, float] = (0.14, 0.16, 0.15),
    ) -> None:
        lines = wrap_text(text, size, CONTENT_WIDTH - indent, bold=(font == "F2"))
        self.ensure_space(len(lines) * leading + 2.0)
        for line in lines:
            self.draw_text(MARGIN_X + indent, self.y, line, font=font, size=size, rgb=rgb)
            self.y -= leading

    def add_entry_header(self, left_bold: str, right_meta: str, subtitle: str | None = None) -> None:
        needed = 28.0 if subtitle else 16.0
        self.ensure_space(needed)
        self.draw_text(MARGIN_X, self.y, left_bold, font="F2", size=10.0, rgb=(0.06, 0.09, 0.08))
        right_w = estimate_text_width(right_meta, 9.0, bold=False)
        self.draw_text(
            PAGE_WIDTH - MARGIN_X - right_w,
            self.y,
            right_meta,
            font="F3",
            size=9.0,
            rgb=(0.32, 0.36, 0.34),
        )
        self.y -= 13.0
        if subtitle:
            self.draw_text(MARGIN_X, self.y, subtitle, font="F3", size=9.2, rgb=(0.24, 0.28, 0.26))
            self.y -= 13.0

    def add_bullet(self, text: str, size: float = 9.1, leading: float = 12.6) -> None:
        bullet_indent = 12.0
        lines = wrap_text(text, size, CONTENT_WIDTH - bullet_indent)
        self.ensure_space(len(lines) * leading + 2.0)
        for idx, line in enumerate(lines):
            if idx == 0:
                self.draw_text(MARGIN_X + 2.0, self.y, "-", font="F2", size=size, rgb=(0.09, 0.32, 0.22))
            self.draw_text(MARGIN_X + bullet_indent, self.y, line, font="F1", size=size)
            self.y -= leading

    def add_labeled_line(self, label: str, value: str, size: float = 9.1, leading: float = 12.6) -> None:
        combined = f"{label}: {value}"
        lines = wrap_text(combined, size, CONTENT_WIDTH)
        self.ensure_space(len(lines) * leading + 2.0)
        for idx, line in enumerate(lines):
            if idx == 0 and ":" in line:
                prefix, rest = line.split(":", 1)
                prefix_with_colon = f"{prefix}:"
                self.draw_text(MARGIN_X, self.y, prefix_with_colon, font="F2", size=size, rgb=(0.08, 0.11, 0.10))
                offset = estimate_text_width(prefix_with_colon, size, bold=True) + 3.0
                self.draw_text(MARGIN_X + offset, self.y, rest.lstrip(), font="F1", size=size)
            else:
                self.draw_text(MARGIN_X + 10.0, self.y, line, font="F1", size=size)
            self.y -= leading

    def add_project_links(self, live_url: str, github_url: str) -> None:
        self.ensure_space(15.0)
        size = 8.9
        live_text = f"Live Preview: {live_url}"
        self.draw_text(MARGIN_X, self.y, live_text, font="F1", size=size, rgb=(0.08, 0.32, 0.22))
        self.add_link(MARGIN_X, self.y, live_text, size, live_url)

        sep_x = MARGIN_X + estimate_text_width(live_text, size) + 12.0
        self.draw_text(sep_x, self.y, "|", font="F1", size=size, rgb=(0.55, 0.58, 0.57))

        gh_x = sep_x + 12.0
        gh_text = f"GitHub: {github_url}"
        self.draw_text(gh_x, self.y, gh_text, font="F1", size=size, rgb=(0.08, 0.32, 0.22))
        self.add_link(gh_x, self.y, gh_text, size, github_url)
        self.y -= 13.0

    def build_bytes(self) -> bytes:
        # Fixed object numbers:
        # 1: Catalog
        # 2: Pages
        # 3: Font F1 (Helvetica)
        # 4: Font F2 (Helvetica-Bold)
        # 5: Font F3 (Helvetica-Oblique)
        objects: dict[int, bytes] = {}
        next_id = 6

        page_ids: list[int] = []

        for page in self.pages:
            stream_text = "\n".join(page.commands) + "\n"
            stream_bytes = stream_text.encode("ascii")

            content_id = next_id
            next_id += 1
            objects[content_id] = (
                f"<< /Length {len(stream_bytes)} >>\nstream\n".encode("ascii")
                + stream_bytes
                + b"endstream"
            )

            annot_ids: list[int] = []
            for link in page.links:
                annot_id = next_id
                next_id += 1
                annot_ids.append(annot_id)
                uri_escaped = pdf_escape(link.uri)
                annot_dict = (
                    f"<< /Type /Annot /Subtype /Link "
                    f"/Rect [{link.x1:.2f} {link.y1:.2f} {link.x2:.2f} {link.y2:.2f}] "
                    f"/Border [0 0 0] "
                    f"/A << /S /URI /URI ({uri_escaped}) >> >>"
                )
                objects[annot_id] = annot_dict.encode("ascii")

            page_id = next_id
            next_id += 1
            page_ids.append(page_id)
            annots_entry = (
                f" /Annots [{' '.join(f'{aid} 0 R' for aid in annot_ids)}]"
                if annot_ids
                else ""
            )
            page_dict = (
                f"<< /Type /Page /Parent 2 0 R "
                f"/MediaBox [0 0 {PAGE_WIDTH:.0f} {PAGE_HEIGHT:.0f}] "
                f"/Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> "
                f"/Contents {content_id} 0 R{annots_entry} >>"
            )
            objects[page_id] = page_dict.encode("ascii")

        kids_str = " ".join(f"{pid} 0 R" for pid in page_ids)
        objects[1] = b"<< /Type /Catalog /Pages 2 0 R >>"
        objects[2] = f"<< /Type /Pages /Kids [{kids_str}] /Count {len(page_ids)} >>".encode("ascii")
        objects[3] = b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"
        objects[4] = b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"
        objects[5] = b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>"

        info_id = next_id
        next_id += 1
        objects[info_id] = (
            b"<< /Title (Mohamed Reda Ali - Curriculum Vitae) "
            b"/Author (Mohamed Reda Ali) "
            b"/Subject (Front-End and Full-Stack Developer CV) "
            b"/Creator (scripts/generate-cv-pdf.py) >>"
        )

        # Serialize PDF 1.4 with byte-accurate xref table
        out = bytearray()
        out.extend(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")

        total_objs = next_id - 1
        offsets: list[int] = [0] * (total_objs + 1)

        for obj_id in range(1, total_objs + 1):
            offsets[obj_id] = len(out)
            out.extend(f"{obj_id} 0 obj\n".encode("ascii"))
            out.extend(objects[obj_id])
            out.extend(b"\nendobj\n")

        xref_offset = len(out)
        out.extend(f"xref\n0 {total_objs + 1}\n".encode("ascii"))
        out.extend(b"0000000000 65535 f \n")
        for obj_id in range(1, total_objs + 1):
            out.extend(f"{offsets[obj_id]:010d} 00000 n \n".encode("ascii"))

        trailer = (
            f"trailer\n<< /Size {total_objs + 1} /Root 1 0 R /Info {info_id} 0 R >>\n"
            f"startxref\n{xref_offset}\n%%EOF\n"
        )
        out.extend(trailer.encode("ascii"))
        return bytes(out)


def generate_cv_pdf(output_path: Path) -> Path:
    pdf = AtsPdfBuilder()

    # Header & Contact
    pdf.add_header(
        full_name="Mohamed Reda Ali",
        role="Front-End & Full-Stack Developer",
        location="Dakhlyia - Mansoura",
        phone="+201068145227",
        email="m07hamedreda25@gmail.com",
        linkedin_label="linkedin.com/in/mohamed-reda-ali",
        linkedin_url="https://www.linkedin.com/in/mohamed-reda-ali",
        github_label="github.com/m07amed25",
        github_url="https://github.com/m07amed25/",
    )

    # Summary
    pdf.add_section_heading("Summary")
    pdf.add_paragraph(
        "Computer Science graduate from Mansoura University specializing in front-end development. "
        "I build responsive, dynamic web applications with React.js, Next.js, and TypeScript, and "
        "I'm currently gaining production experience through a paid internship at Omnexa, where I "
        "work on scalable dashboards, RBAC, and multi-language UI systems. I enjoy solving real "
        "front-end problems and continuously sharpening my skills with modern frameworks and tools."
    )
    pdf.add_spacer(8.0)

    # Experience
    pdf.add_section_heading("Experience")
    pdf.add_entry_header(
        left_bold="Omnexa - Front-End Developer (Paid Internship)",
        right_meta="Jul 2026 - Oct 2026",
    )
    pdf.add_labeled_line(
        "Skills",
        "ReactJs, NextJs, TypeScript, TanStack Query, Zustand, Nuqs, Tailwind CSS, Next-intl, React Hook Form",
    )
    pdf.add_spacer(2.0)
    experience_highlights = [
        "Architected a scalable, high-performance admin dashboard using Next.js 16 (App Router) and React 19, leveraging React Server Components (RSC) to minimize client bundle size and optimize load performance.",
        "Engineered client/server state separation using TanStack Query v5 for background revalidation and caching, Zustand for UI state, and Nuqs for bookmarkable, URL-driven search and filter state.",
        "Built reusable, headless data tables using TanStack Table v8 with server-side pagination, sorting, and multi-facet filtering, integrated with SheetJS (XLSX) and React-PDF for dynamic export generation.",
        "Implemented a multi-language (Arabic/English) setup via next-intl, enforcing RTL/LTR layout adaptivity using Tailwind CSS logical spacing properties (ms-, me-, ps-, pe-) for local UX compliance.",
        "Streamlined form handling and validation with React Hook Form and Zod, combined with Auth.js (v5) for secure JWT session management, Role-Based Access Control (RBAC), and automated Axios interceptors.",
    ]
    for item in experience_highlights:
        pdf.add_bullet(item)
    pdf.add_spacer(8.0)

    # Education
    pdf.add_section_heading("Education")
    pdf.add_entry_header(
        left_bold="Computer Science, Mansoura University",
        right_meta="Oct 2022 - Jul 2026  |  Grade: Good",
    )
    education_highlights = [
        "Studied core subjects including Data Structures, Operating Systems, Software Engineering, and Programming Language Design.",
        "Gained hands-on experience in C#, OOP, Assembly Language, and Digital Signal Processing.",
        "Developed skills in building web applications, API integration, and application state management using modern frameworks.",
        "Experienced in version control (Git) and collaborative development workflows.",
    ]
    for item in education_highlights:
        pdf.add_bullet(item)
    pdf.add_spacer(8.0)

    # Technical Skills
    pdf.add_section_heading("Technical Skills")
    pdf.add_labeled_line(
        "Front-End (Programming)",
        "JavaScript, TypeScript, ES6+, HTML, CSS, OOP",
    )
    pdf.add_labeled_line(
        "Front-End (Frameworks & Libraries)",
        "React, Next.js, Tailwind CSS, Shadcn UI, Spring (Java)",
    )
    pdf.add_labeled_line(
        "Front-End (Database)",
        "Prisma ORM, Neon DB",
    )
    pdf.add_labeled_line(
        "Front-End (UI/UX & Tools)",
        "Figma, Responsive Design, Component-Based Architecture",
    )
    pdf.add_labeled_line(
        "Front-End (Testing & DevTools)",
        "Chrome DevTools, React Testing Library",
    )
    pdf.add_labeled_line(
        "Back-End (Programming)",
        "JavaScript, TypeScript, Java, C++",
    )
    pdf.add_labeled_line(
        "Back-End (Frameworks)",
        "Node.js, NestJS, Spring (Spring Boot)",
    )
    pdf.add_labeled_line(
        "Back-End (Database)",
        "MongoDB, NeonDB, PostgreSQL, DBMS",
    )
    pdf.add_labeled_line(
        "Version Control",
        "Git, GitHub (Collaborative development)",
    )
    pdf.add_labeled_line(
        "Communication",
        "Strong written and visual communication, presenting design rationale clearly.",
    )
    pdf.add_spacer(8.0)

    # Projects
    pdf.add_section_heading("Projects")
    pdf.add_entry_header(
        left_bold="DevReview-AI (AI Code Review System from GitHub)",
        right_meta="Full-Stack Project",
    )
    pdf.add_project_links(
        live_url="https://codecatch.dev",
        github_url="https://github.com/m07amed25/DevReview-AI",
    )
    devreview_features = [
        "Developed a full-stack code review platform using Next.js, TypeScript, and Prisma, enabling collaborative code analysis and feedback workflows.",
        "Integrated authentication, team management, and GitHub repository connectivity for seamless user onboarding and secure access control.",
        "Implemented real-time features such as collaborative review sessions and notifications using Pusher and Inngest event-driven architecture.",
    ]
    for item in devreview_features:
        pdf.add_bullet(item)
    pdf.add_spacer(6.0)

    pdf.add_entry_header(
        left_bold="Rawad",
        right_meta="Full-Stack Project",
    )
    pdf.add_project_links(
        live_url="https://rawad-mu.vercel.app",
        github_url="https://github.com/m07amed25/rawad",
    )
    rawad_features = [
        "Developed a full-stack web app using Next.js and TypeScript with role-based dashboards for students and teachers.",
        "Implemented secure authentication, onboarding, and profile management workflows.",
        "Built exam management features: creation, grading, proctoring, and real-time results.",
        "Utilized Prisma ORM for efficient and reliable database operations.",
        "Designed and maintained reusable, responsive UI components for a modern user experience.",
    ]
    for item in rawad_features:
        pdf.add_bullet(item)
    pdf.add_spacer(8.0)

    # Extracurricular Activities
    pdf.add_section_heading("Extracurricular Activities")
    pdf.add_entry_header(left_bold="Mega Team MU - Member", right_meta="2022 - March, 2025")
    pdf.add_entry_header(left_bold="CAT Reloaded MU - Member", right_meta="2025 - Feb, Present")
    pdf.add_spacer(6.0)

    # Personal Skills
    pdf.add_section_heading("Personal Skills")
    pdf.add_bullet("Communication Skills (Mega Team MU)")
    pdf.add_bullet("Teamwork (Mega Team MU)")
    pdf.add_bullet("Leadership (Mega Team MU)")
    pdf.add_bullet("Video Editing (Mega Team MU - CAT Reloaded MU)")

    output_path.parent.mkdir(parents=True, exist_ok=True)
    pdf_bytes = pdf.build_bytes()
    output_path.write_bytes(pdf_bytes)
    return output_path


def main() -> None:
    repo_root = Path(__file__).resolve().parent.parent
    output = repo_root / "public" / "Mohamed-Reda-Ali-CV.pdf"
    generate_cv_pdf(output)
    size_kb = output.stat().st_size / 1024.0
    print(f"Generated {output} ({output.stat().st_size} bytes / {size_kb:.2f} KB)")


if __name__ == "__main__":
    main()
