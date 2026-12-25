
// ==========================================
// MARIE CURIE - EDUCATION DETAILS
// ==========================================

const educationDetails = {

    // CARD 1: EARLY EDUCATION
    "early-education": {
        title: "Early Education",
        subtitle: "The beginning of a curious and brilliant mind",
        heading: "Her Childhood and School Years",

        image: "../images/early_edc.jpg",

        content: `
            <p>
                Marie Curie was born Maria Salomea Skłodowska on
                November 7, 1867, in Warsaw, Poland. From an early
                age, she showed a strong interest in learning and
                had a remarkable ability to understand difficult subjects.
            </p>

            <p>
                Her father, Władysław Skłodowski, was a mathematics
                and physics teacher. His knowledge and passion for
                education helped develop Marie's interest in science.
            </p>

            <h3>School Years</h3>

            <p>
                Marie studied at local schools in Warsaw and was
                known for her intelligence and dedication. In 1883,
                she completed her secondary education with a gold
                medal at the age of 15.
            </p>

            <p>
                However, women had limited opportunities to attend
                universities in Russian-controlled Poland. Despite
                these restrictions, Marie remained determined to
                continue her education.
            </p>

            <h3>A Strong Desire to Learn</h3>

            <p>
                Her early education gave her a strong academic
                foundation and prepared her for the challenges
                she would face in pursuing higher education.
            </p>
        `
    },


    // CARD 2: FLYING UNIVERSITY
    "flying-university": {
        title: "The Flying University",
        subtitle: "Learning despite social and educational restrictions",
        heading: "Education Beyond Traditional Classrooms",

        image: "../images/fly_uni.jpg",

        content: `
            <p>
                During Marie Curie's youth, women in Russian-controlled
                Poland faced restrictions on higher education.
                Many educational opportunities were unavailable
                through official institutions.
            </p>

            <h3>What Was the Flying University?</h3>

            <p>
                The Flying University was a secret educational
                organization in Warsaw. It offered classes in
                subjects that were restricted or difficult to
                study in official institutions.
            </p>

            <p>
                Its classes were held in different private locations
                to avoid government attention. The institution
                provided educational opportunities to women and
                others who wanted to continue learning.
            </p>

            <h3>Marie Curie's Learning Journey</h3>

            <p>
                Marie participated in underground education
                in Warsaw, including the educational environment
                associated with the Flying University.
                These experiences strengthened her knowledge
                and determination.
            </p>

            <p>
                She later worked as a governess to earn money
                and help support her sister's education in Paris,
                while saving for her own university studies.
            </p>
        `
    },


    // CARD 3: UNIVERSITY OF PARIS
    "sorbonne": {
        title: "University of Paris",
        subtitle: "Her journey towards advanced studies in science",
        heading: "Studying at the Sorbonne",

        image: "../images/uni.jpg",

        content: `
            <p>
                In 1891, Marie Curie moved from Poland to Paris
                to pursue higher education. She enrolled at the
                University of Paris, commonly known as the Sorbonne.
            </p>

            <h3>Studying Physics</h3>

            <p>
                Marie devoted herself to studying physics and
                mathematics. Life in Paris was not easy. She
                experienced financial difficulties and often
                lived in modest conditions while focusing on
                her education.
            </p>

            <p>
                In 1893, she earned a degree in physics,
                finishing first in her class.
            </p>

            <h3>Further Studies in Mathematics</h3>

            <p>
                Marie continued her studies and earned a
                mathematics degree in 1894. Her strong
                academic performance prepared her for
                a future in scientific research.
            </p>

            <p>
                Her years at the Sorbonne became an important
                foundation for the discoveries that would
                later transform science.
            </p>
        `
    },


    // CARD 4: ACADEMIC ACHIEVEMENTS
    "academic-achievements": {
        title: "Academic Achievements",
        subtitle: "The degrees and academic milestones that shaped her career",
        heading: "A Record of Academic Excellence",

        image: "../images/academic.jpg",

        content: `
            <p>
                Marie Curie's academic journey was marked by
                exceptional dedication and achievement.
                Her education in physics and mathematics
                prepared her to become one of the most
                influential scientists in history.
            </p>

            <h3>Physics Degree – 1893</h3>

            <p>
                Marie earned her physics degree from the
                University of Paris in 1893, finishing first
                in her class.
            </p>

            <h3>Mathematics Degree – 1894</h3>

            <p>
                In 1894, she completed another degree,
                this time in mathematics. This expanded
                her scientific knowledge and research skills.
            </p>

            <h3>Doctorate in Science – 1903</h3>

            <p>
                Marie completed her doctoral research on
                radioactive substances and received her
                doctorate in 1903. Her work made a major
                contribution to the scientific understanding
                of radioactivity.
            </p>

            <p>
                These academic achievements helped establish
                her reputation as a pioneering physicist
                and chemist.
            </p>
        `
    }

};


// ==========================================
// DISPLAY SELECTED EDUCATION DETAIL
// ==========================================

const params = new URLSearchParams(window.location.search);

const selectedTopic = params.get("topic");

const detail = educationDetails[selectedTopic];

if (detail) {

    document.getElementById("detailTitle").textContent =
        detail.title;

    document.getElementById("detailSubtitle").textContent =
        detail.subtitle;

    document.getElementById("detailHeading").textContent =
        detail.heading;

    document.getElementById("detailImage").src =
        detail.image;

    document.getElementById("detailImage").alt =
        detail.title;

    document.getElementById("detailContent").innerHTML =
        detail.content;

    document.title = detail.title + " | Marie Curie";

} else {

    document.getElementById("detailTitle").textContent =
        "Page Not Found";

    document.getElementById("detailSubtitle").textContent =
        "The requested education topic could not be found.";

    document.getElementById("detailHeading").textContent =
        "Please return to the Education page.";

    document.getElementById("detailImage").style.display =
        "none";

    document.getElementById("detailContent").innerHTML =
        "<p>Please select a valid topic from the Education page.</p>";
}
