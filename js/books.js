
/* ==========================================
   MARIE CURIE - BOOK DETAILS
========================================== */

const books = {

    treatise: {
        title: "Treatise on Radioactivity",
        year: "1910",
        category: "Scientific Book",
        image: "../images/treatise-radioactivity.jpg",

        description: `
            Treatise on Radioactivity is one of Marie Curie's
            most important scientific publications. Published
            in 1910, this work explains the scientific study
            of radioactive substances and their properties.

            It presents important knowledge about radioactivity,
            radioactive elements and the experiments that helped
            scientists understand atomic science.
        `,

        topics: [
            "Radioactivity and its scientific principles",
            "Properties of radioactive substances",
            "Radium and other radioactive elements",
            "Scientific experiments and measurements"
        ],

        importance: `
            This publication became an important scientific
            reference for researchers studying radioactivity.
            It helped organize and explain the knowledge
            developed through Marie Curie's research.
        `
    },

    thesis: {
        title: "Researches on Radioactive Substances",
        year: "1903",
        category: "Doctoral Thesis",
        image: "../images/recherches-radioactive.jpg",

        description: `
            Recherches sur les substances radioactives
            was Marie Curie's doctoral thesis, published
            in 1903. It presented her investigations into
            radioactive substances and their properties.

            Her research examined the radiation produced
            by different elements and contributed to the
            development of modern physics.
        `,

        topics: [
            "Study of radioactive substances",
            "Experiments with uranium compounds",
            "Investigation of radium",
            "Measurement of radioactive activity"
        ],

        importance: `
            This thesis represented a major milestone in
            Marie Curie's scientific career. It documented
            important research that contributed to her
            recognition in the scientific community.
        `
    },

    pierre: {
        title: "Pierre Curie",
        year: "1923",
        category: "Biography",
        image: "../images/pierre-curie-book.jpg",

        description: `
            Pierre Curie is a biography written by Marie Curie
            about her husband and scientific partner.

            The book describes his personal life, scientific
            interests, discoveries and contributions to physics.
            It also presents the story of their shared scientific
            journey.
        `,

        topics: [
            "Early life of Pierre Curie",
            "His scientific education",
            "Major scientific discoveries",
            "His partnership with Marie Curie"
        ],

        importance: `
            This biography preserves the memory of Pierre Curie's
            scientific achievements and provides insight into
            the life of one of the important physicists of
            the nineteenth century.
        `
    },

    research: {
        title: "Scientific Research Papers",
        year: "1898–1934",
        category: "Research Collection",
        image: "../images/marie-research-writing.jpg",

        description: `
            Marie Curie published numerous scientific papers
            throughout her career. These papers documented
            her experiments, observations and findings
            about radioactive elements.

            Her research writings helped communicate scientific
            discoveries to the wider research community.
        `,

        topics: [
            "Discovery of polonium and radium",
            "Radioactive elements",
            "Scientific experiments",
            "Properties of radioactive materials"
        ],

        importance: `
            Her scientific papers created a valuable record
            of research in radioactivity and supported the
            progress of modern physics and chemistry.
        `
    },

    nobel: {
        title: "Nobel Lecture",
        year: "1911",
        category: "Scientific Lecture",
        image: "../images/marie-nobel-lecture.jpg",

        description: `
            Marie Curie's Nobel Lecture was connected with
            the scientific work that earned her the 1911
            Nobel Prize in Chemistry.

            It discussed the study of radioactive elements,
            the properties of radium and the progress made
            in understanding radioactivity.
        `,

        topics: [
            "Scientific study of radium",
            "Radioactive elements",
            "Properties of radioactive substances",
            "Progress in radioactivity research"
        ],

        importance: `
            Her Nobel Lecture highlighted the importance
            of radioactivity research and presented the
            scientific achievements behind her Nobel Prize.
        `
    },

    writings: {
        title: "Scientific Writings & Studies",
        year: "1900s–1930s",
        category: "Academic Writings",
        image: "../images/marie-research-writing.jpg",

        description: `
            Marie Curie's academic writings include research
            discussions, scientific observations and studies
            related to radioactivity.

            These writings reflect her dedication to scientific
            investigation and the development of knowledge
            about radioactive materials.
        `,

        topics: [
            "Scientific observations",
            "Radioactivity research",
            "Academic studies",
            "Contributions to physics and chemistry"
        ],

        importance: `
            Her written work continues to provide historical
            insight into the development of radioactivity
            research and the achievements of early modern science.
        `
    }

};


/* GET SELECTED BOOK FROM URL */

const params = new URLSearchParams(window.location.search);
const selectedBook = params.get("book");

const book = books[selectedBook];
const bookTitleElement = document.getElementById("bookTitle");
const bookDescriptionElement = document.getElementById("bookDescription");


/* DISPLAY BOOK DETAILS */

if (bookTitleElement && bookDescriptionElement && book) {

    bookTitleElement.textContent = book.title;

    document.getElementById("bookYear").textContent = book.year;

    document.getElementById("bookCategory").textContent = book.category;

    document.getElementById("bookImage").src = book.image;

    document.getElementById("bookImage").alt = book.title;

    bookDescriptionElement.textContent = book.description.trim();

    document.getElementById("bookImportance").textContent =
        book.importance.trim();

    const topicsList = document.getElementById("bookTopics");

    book.topics.forEach(topic => {

        const li = document.createElement("li");

        li.textContent = topic;

        topicsList.appendChild(li);

    });

} else if (bookTitleElement && bookDescriptionElement) {

    bookTitleElement.textContent = "Book Not Found";

    bookDescriptionElement.textContent =
        "Sorry, the requested publication could not be found.";

}
