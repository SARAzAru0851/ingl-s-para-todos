/**
 * @jest-environment jsdom
 */

const { mostrarSeccion, cerrarSeccion } = require("../scripts");

function buildSections() {
    document.body.innerHTML = `
        <div id="seccion1" class="mini-seccion" style="display:none"></div>
        <div id="seccion2" class="mini-seccion" style="display:none"></div>
        <div id="seccion3" class="mini-seccion" style="display:none"></div>
        <div id="seccion4" class="mini-seccion" style="display:none"></div>
    `;
}

describe("mostrarSeccion", () => {
    beforeEach(buildSections);

    test("displays the target section", () => {
        mostrarSeccion("seccion1");
        expect(document.getElementById("seccion1").style.display).toBe("block");
    });

    test("hides all other sections when one is shown", () => {
        mostrarSeccion("seccion2");

        expect(document.getElementById("seccion1").style.display).toBe("none");
        expect(document.getElementById("seccion2").style.display).toBe("block");
        expect(document.getElementById("seccion3").style.display).toBe("none");
        expect(document.getElementById("seccion4").style.display).toBe("none");
    });

    test("switching sections hides the previous one", () => {
        mostrarSeccion("seccion1");
        expect(document.getElementById("seccion1").style.display).toBe("block");

        mostrarSeccion("seccion3");
        expect(document.getElementById("seccion1").style.display).toBe("none");
        expect(document.getElementById("seccion3").style.display).toBe("block");
    });

    test("can re-open the same section after switching", () => {
        mostrarSeccion("seccion1");
        mostrarSeccion("seccion2");
        mostrarSeccion("seccion1");
        expect(document.getElementById("seccion1").style.display).toBe("block");
        expect(document.getElementById("seccion2").style.display).toBe("none");
    });

    test("works with the last section", () => {
        mostrarSeccion("seccion4");
        expect(document.getElementById("seccion4").style.display).toBe("block");
    });
});

describe("cerrarSeccion", () => {
    beforeEach(buildSections);

    test("hides the specified section", () => {
        mostrarSeccion("seccion1");
        expect(document.getElementById("seccion1").style.display).toBe("block");

        cerrarSeccion("seccion1");
        expect(document.getElementById("seccion1").style.display).toBe("none");
    });

    test("does not affect other sections", () => {
        mostrarSeccion("seccion2");
        cerrarSeccion("seccion2");

        expect(document.getElementById("seccion1").style.display).toBe("none");
        expect(document.getElementById("seccion3").style.display).toBe("none");
        expect(document.getElementById("seccion4").style.display).toBe("none");
    });

    test("closing an already hidden section keeps it hidden", () => {
        cerrarSeccion("seccion3");
        expect(document.getElementById("seccion3").style.display).toBe("none");
    });
});
