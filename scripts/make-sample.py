# Gera os três PDFs-modelo do kit em public/samples/ (a biblioteca /access aponta para eles):
#   study-kit-ebook-sample.pdf   capa + capítulo de Active recall
#   study-kit-cards-sample.pdf   uma folha de 6 fichas 5 x 3 com linhas de corte tracejadas
#   study-kit-weekly-plan.pdf    plano da semana de prova preenchido + cópia em branco
# FICTÍCIO: modelos até existirem os PDFs reais (09). Precisa de fpdf2 (pip install fpdf2).
# Rodar da raiz: python scripts/make-sample.py
import os

from fpdf import FPDF

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "samples")

GREEN = (27, 115, 17)
INK = (10, 42, 16)
ICE = (122, 231, 255)
ORCHID = (219, 77, 255)
GREY = (61, 90, 65)

CARDS = [
    ("01", "Why does rereading feel like studying?"),
    ("02", "What makes a card move one box right?"),
    ("05", "Why mix two subjects in one session?"),
    ("09", "How many items fit in one chunk?"),
    ("10", "What goes in the other room during a Pomodoro?"),
    ("12", "What do you do right after closing the book?"),
]
PLAN = [("Mon", "Bio: 10 cards"), ("Tue", "History"), ("Wed", "Bio again"), ("Thu", "Mix both"),
        ("Fri", "Quick quiz"), ("Sat", "Rest"), ("Sun", "Test day")]


def ebook():
    pdf = FPDF(format="letter")
    pdf.set_title("Clever Chapter Study Kit - ebook sample")
    pdf.set_author("Clever Chapter Co.")
    pdf.add_page()
    pdf.set_fill_color(*GREEN)
    pdf.rect(0, 0, 216, 279, style="F")
    pdf.set_text_color(255, 255, 255)
    pdf.set_font("Courier", style="B", size=40)
    pdf.set_xy(20, 70)
    pdf.multi_cell(170, 16, "Stop\nrereading.")
    pdf.set_font("Helvetica", size=13)
    pdf.set_xy(20, 120)
    pdf.multi_cell(170, 7, "Clever Chapter Study Kit\n12 techniques - sample chapter")
    pdf.set_xy(20, 255)
    pdf.cell(0, 6, "Clever Chapter Co. - cleverchapterco.com")

    pdf.add_page()
    pdf.set_text_color(*INK)
    pdf.set_font("Courier", style="B", size=10)
    pdf.set_xy(20, 20)
    pdf.cell(0, 6, "STUDY KIT - CH. 12")
    pdf.set_draw_color(*ORCHID)
    pdf.set_line_width(1)
    pdf.line(20, 29, 196, 29)
    pdf.set_font("Courier", style="B", size=28)
    pdf.set_xy(20, 36)
    pdf.cell(0, 14, "Active recall.")
    pdf.set_font("Helvetica", size=12)
    pdf.set_xy(20, 58)
    for p in [
        "Close the book and write down everything you remember. Then open it and check what you missed. "
        "The gaps are what you study next.",
        "Rereading feels like studying because the page looks familiar. Familiar is not the same as knowing. "
        "Recall makes you pull the answer out without the page in front of you, and that pulling is what "
        "makes it stick.",
        "Tonight: pick one page you studied this week. Close it. Set a timer for five minutes and write what "
        "you remember. Open the page, mark the gaps in color, and make one card for each gap.",
    ]:
        pdf.multi_cell(176, 6.5, p)
        pdf.ln(4)
        pdf.set_x(20)
    pdf.output(os.path.join(OUT, "study-kit-ebook-sample.pdf"))


def card_sheet():
    pdf = FPDF(format="letter")
    pdf.set_title("Clever Chapter Study Kit - printable cards sample")
    pdf.add_page()
    w, h = 127, 76.2  # 5 x 3 pol.
    x0, y0 = (216 - w) / 2, 14
    for i, (n, q) in enumerate(CARDS[:3]):
        y = y0 + i * (h + 8)
        pdf.set_draw_color(*GREY)
        pdf.set_line_width(0.3)
        pdf.set_dash_pattern(dash=2, gap=2)
        pdf.rect(x0, y, w, h)
        pdf.set_dash_pattern()
        pdf.set_text_color(*INK)
        pdf.set_font("Courier", style="B", size=9)
        pdf.set_xy(x0 + 6, y + 5)
        pdf.cell(0, 5, f"Q - Technique {n}")
        pdf.set_draw_color(*ORCHID)
        pdf.set_line_width(0.8)
        pdf.line(x0, y + 13, x0 + w, y + 13)
        pdf.set_draw_color(*ICE)
        pdf.set_line_width(0.4)
        for k in range(1, 7):
            pdf.line(x0, y + 13 + k * 9.5, x0 + w, y + 13 + k * 9.5)
        pdf.set_font("Courier", style="B", size=13)
        pdf.set_xy(x0 + 6, y + 17)
        pdf.multi_cell(w - 12, 9.5, q)
    pdf.output(os.path.join(OUT, "study-kit-cards-sample.pdf"))


def plan():
    pdf = FPDF(orientation="L", format="letter")
    pdf.set_title("Clever Chapter Study Kit - weekly plan")
    for filled in (True, False):
        pdf.add_page()
        pdf.set_text_color(*INK)
        pdf.set_font("Courier", style="B", size=16)
        pdf.set_xy(16, 16)
        pdf.cell(0, 8, "TEST WEEK PLAN" + ("" if filled else " - blank"))
        col = (279 - 32) / 7
        pdf.set_draw_color(*ICE)
        pdf.set_line_width(0.6)
        for i, (d, t) in enumerate(PLAN):
            x = 16 + i * col
            if i:
                pdf.line(x, 34, x, 190)
            pdf.set_font("Courier", style="B", size=11)
            pdf.set_xy(x + 3, 36)
            pdf.cell(col - 6, 6, d)
            if filled:
                pdf.set_font("Helvetica", size=11)
                pdf.set_xy(x + 3, 46)
                pdf.multi_cell(col - 6, 6, t)
    pdf.output(os.path.join(OUT, "study-kit-weekly-plan.pdf"))


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    ebook()
    card_sheet()
    plan()
    print("ok:", sorted(os.listdir(OUT)))
