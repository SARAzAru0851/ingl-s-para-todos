/**
 * @jest-environment jsdom
 */

const fs = require("fs");
const path = require("path");

let htmlContent;

beforeAll(() => {
    htmlContent = fs.readFileSync(
        path.resolve(__dirname, "../index.html"),
        "utf8"
    );
    document.documentElement.innerHTML = htmlContent;
});

describe("HTML meta and head", () => {
    test("declares charset UTF-8", () => {
        expect(htmlContent).toMatch(/charset=["']?UTF-8["']?/i);
    });

    test("includes viewport meta tag", () => {
        const viewport = document.querySelector('meta[name="viewport"]');
        expect(viewport).not.toBeNull();
        expect(viewport.getAttribute("content")).toContain("width=device-width");
    });

    test("links to style.css", () => {
        const link = document.querySelector('link[rel="stylesheet"]');
        expect(link).not.toBeNull();
        expect(link.getAttribute("href")).toBe("style.css");
    });

    test("links to a favicon", () => {
        const favicon = document.querySelector('link[rel="icon"]');
        expect(favicon).not.toBeNull();
        expect(favicon.getAttribute("href")).toContain("ico");
    });
});

describe("navigation buttons", () => {
    test("has exactly 4 navigation buttons", () => {
        const buttons = document.querySelectorAll("table button");
        expect(buttons.length).toBe(4);
    });

    test("buttons have correct labels", () => {
        const buttons = document.querySelectorAll("table button");
        const labels = Array.from(buttons).map((b) => b.textContent.trim());
        expect(labels).toEqual([
            "MISION",
            "VISION",
            "PUBLICO OBJETIVO",
            "IMPACTO ESPERADO",
        ]);
    });

    test("each button calls mostrarSeccion with the correct id", () => {
        const buttons = document.querySelectorAll("table button");
        buttons.forEach((btn, i) => {
            const onclick = btn.getAttribute("onclick");
            expect(onclick).toContain(`seccion${i + 1}`);
        });
    });
});

describe("content sections (mini-seccion)", () => {
    test("has exactly 4 content sections", () => {
        const sections = document.querySelectorAll(".mini-seccion");
        expect(sections.length).toBe(4);
    });

    test("each section has a close button", () => {
        const sections = document.querySelectorAll(".mini-seccion");
        sections.forEach((sec) => {
            const closeBtn = sec.querySelector(".close-btn");
            expect(closeBtn).not.toBeNull();
        });
    });

    test("each section has non-empty paragraph content", () => {
        const sections = document.querySelectorAll(".mini-seccion");
        sections.forEach((sec) => {
            const p = sec.querySelector("p");
            expect(p).not.toBeNull();
            expect(p.textContent.trim().length).toBeGreaterThan(0);
        });
    });

    test("section IDs match seccion1 through seccion4", () => {
        for (let i = 1; i <= 4; i++) {
            expect(document.getElementById(`seccion${i}`)).not.toBeNull();
        }
    });
});

describe("social and feature list", () => {
    test("has list items for features", () => {
        const items = document.querySelectorAll("ul li");
        expect(items.length).toBeGreaterThanOrEqual(5);
    });

    test("each list item contains an image", () => {
        const items = document.querySelectorAll("ul li");
        items.forEach((li) => {
            const img = li.querySelector("img");
            expect(img).not.toBeNull();
            expect(img.getAttribute("alt")).toBeTruthy();
        });
    });

    test("contains a link to Google Classroom", () => {
        const link = document.querySelector('a[href*="classroom.google.com"]');
        expect(link).not.toBeNull();
        expect(link.getAttribute("target")).toBe("_blank");
    });
});

describe("scripts.js reference", () => {
    test("references scripts.js", () => {
        const script = document.querySelector('script[src="scripts.js"]');
        expect(script).not.toBeNull();
    });
});
