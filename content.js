/* ALL THE WORDS ON THE SITE LIVE HERE.
   Edit the text between the quotes, save, refresh. */

const CONTENT = {

  name: "Ruta Roberts",
  // Header line. `logo` replaces the word on screen; to use another version, swap the file.
  status: { text: "Currently at", logo: "images/yahoo.svg", logoAlt: "Yahoo!" },
  headline: ["Ruta Roberts", "Senior Product Designer"],   // one item per line

  intro: "I design products at Yahoo!, with a background in business consulting, international orchestras and hospitality.",

  /* One circle per area, each with its own voice in the theremin. Clicking a
     circle opens its section further down.
       name: one word, so every circle looks alike
       note: exactly two short lines
       text, facts, photo: the section it opens. facts are [what, detail, when, link]. */
  areasTitle: "Experience",
  areas: [
    {
      id: "product", name: "Product", note: ["Senior designer", "at Yahoo!"], color: "#ff4a1c",
      title: "Product design",
      text: "Research first, then design that holds up in the real world. I have worked on e-commerce, SaaS, nonprofit and gaming products, from first interviews to design systems and handoff.",
      facts: [
        ["Yahoo!", "Senior Product Designer", "2025 to now"],
        ["Liberation, The Bodega", "UX Designer", "2024 to 2025"],
        ["Sustainable Trades", "Product Designer", "2023 to 2024"],
        ["HELPipedia", "Product Designer", "2023"],
        ["Central Coast Media Education Foundation", "Product Designer, including AR and VR in Unity", "2022 to 2023"],
      ],
      link: { label: "See the case studies", to: "work" },
    },
    {
      id: "business", name: "Business", note: ["Consulting and", "growth strategy"], color: "#ffc52e",
      title: "Business",
      text: "Consulting and project management gave me the other half of product: what a decision costs, who it serves and how to get people behind it.",
      facts: [
        ["Business consulting", "Coached teams and developed growth strategies", ""],
        ["Project management", "Plans, people and deadlines", ""],
        ["Events and my own brand", "Where I discovered product design", "2018"],
      ],
    },
    {
      id: "music", name: "Music", note: ["Orchestras and", "20+ instruments"], color: "#ffb4c8",
      title: "Music",
      text: "An orchestra is a product team with a hard deadline. Everyone owns one part, nobody hears the whole from their own chair, and it ships live. It taught me consistency, quick decisions and collaboration.",
      facts: [
        ["Master's and Bachelor's degrees", "Lithuanian Academy of Music and Theatre, Vilnius", ""],
        ["International orchestras", "Where I grew up", ""],
        ["20+ instruments", "Each one makes you a beginner again", ""],
      ],
      photo: "images/music.webp", photoAlt: "Playing the vibraphone in a sunlit hall",
    },
    {
      id: "hospitality", name: "Hospitality", note: ["Restaurants,", "bars and bakeries"], color: "#94baf3",
      title: "Hospitality",
      text: "I managed the venues and led the teams, in rooms where feedback takes minutes and a broken flow becomes a line out the door. No better training for user experience.",
      facts: [
        ["Restaurants and cocktail bars", "Managed venues and teams", ""],
        ["Bakeries and pastry production", "Managed fast-paced facilities", ""],
        ["Kitas Kampas", "Theatre café and bar in Vilnius. Led concept creation and brand identity", "2020", "https://kitaskampas.lt/"],
      ],
      photo: "images/bar.webp", photoAlt: "Making drinks behind a bar for two guests",
    },
  ],

  workTitle: "Selected work",
  workIntro: "Four projects from before Yahoo!, across e-commerce, nonprofit and mobile.",

  /* slug   = the address of the case study (#cocktail-lab)
     poster = the giant title, when it should be shorter than `title`
     mockup = the device image
     ground, text, accent = background, small text and giant title colors,
              taken from that project's own interface

     `intro` is the large opening statement: what it is, and what you did.
     Each section can hold a `title`, `text` (one paragraph per item) and one visual:
       palettes: before and after colors
       renames:  [before, after] pairs
       list:     [name, detail] rows
       results:  [number, what it means] pairs
       specimen: typefaces shown large
       wide:     a large image
       image:    "images/file.webp" with `alt` */
  projects: [
    {
      slug: "liberation-the-bodega",
      when: "2024 to 2025",
      title: "Liberation, The Bodega", poster: "Liberation",
      summary: "Ordering custom meals and booking event catering, in one place.",
      kind: "E-commerce website",
      did: ["UX and UI design", "Style guide", "Design QA and handoff"],
      mockup: "images/liberation.webp", ground: "#136145", text: "#ffffff", accent: "#f9e18b",
      intro: "Liberation makes custom meals and event catering easy to order. I designed the category and product pages.",
      sections: [
        { wide: "images/liberation-close.webp", alt: "Liberation home page: You choose, we create" },
        { title: "Color that sells food", text: ["The first direction was dark. I pushed for a brighter palette, and the client chose it."],
          palettes: { before: ["#7281b3", "#32374e", "#4d323b"], after: ["#f2735a", "#f9e18b", "#94baf3"], labels: ["Flexible", "Premium", "Personal"] } },
        { title: "A font that could ship", text: ["Development limits ruled out the client's first choice. I found a close match in Patrick Hand and paired it with Poppins."],
          specimen: [["Patrick Hand", "You choose, we create"], ["Poppins", "Personalized meals, crafted in our kitchen, delivered to your table."]] },
        { title: "Result", results: [["12%", "higher conversion"]] },
      ],
    },
    {
      slug: "sustainable-trades",
      when: "2023 to 2024",
      title: "Sustainable Trades",
      summary: "A marketplace for local businesses and ethical practices.",
      kind: "E-commerce website",
      did: ["Homepage redesign", "Design system", "Stakeholder collaboration"],
      mockup: "images/sustainable-trades.webp", ground: "#d4e2cb", text: "#16332d", accent: "#136145",
      intro: "Sustainable Trades connects shoppers with local, ethical businesses. I redesigned the homepage with stakeholders and developers.",
      sections: [
        { title: "Products easier to find", text: ["I clarified the user flows and built a reusable design system in Figma, which sped up every iteration after it."] },
        { title: "Result", results: [["20%", "higher customer satisfaction"]] },
      ],
    },
    {
      slug: "helpipedia",
      when: "2023",
      title: "HELPipedia",
      summary: "Career and life skills that young people can actually find.",
      kind: "Nonprofit website",
      did: ["User research", "Wireframes and redesign", "Design system"],
      mockup: "images/helpipedia.webp", ground: "#a4481c", text: "#fff2d4", accent: "#ffd9c2",
      intro: "HELPipedia teaches young people skills for work and life. I ran the user research and redesigned the site around it.",
      sections: [
        { title: "Open to everyone", text: ["I simplified the navigation and closed WCAG 2.1 accessibility gaps."] },
        { title: "Result", results: [["20%", "more user engagement"], ["35%", "fewer design inconsistencies"]] },
      ],
    },
    {
      slug: "cocktail-lab",
      when: "2023",
      title: "Cocktail Lab",
      summary: "Step-by-step mixology for beginners.",
      kind: "Mobile app",
      did: ["User research and flows", "Prototyping", "Usability testing"],
      mockup: "images/cocktail-lab.webp", ground: "#eda1ab", text: "#2a0f1c", accent: "#5b1230",
      intro: "Cocktail recipe apps were hard for beginners. Cocktail Lab guides them step by step. I ran the research, prototyping and usability testing.",
      sections: [
        { wide: "images/cocktail-close.webp", alt: "Three Cocktail Lab screens: Recipes, My Lab and Articles" },
        { title: "Names people understand", text: ["Usability tests showed where people got stuck, so I renamed the features that confused them."],
          renames: [["Cocktail Compass", "Compass"], ["My Studio", "My Lab"], ["The List", "Inventory"], ["Explore", "Home"]] },
        { title: "Search that explains itself", text: ["Every filter now comes with an example."],
          list: [["By flavor", "Sweet or sour"], ["By technique", "Stirred or shaken"], ["By style", "Aromatic or long drink"], ["By alcohol volume", "Light or stronger"]] },
      ],
    },
  ],

  aboutTitle: "How I got to product",
  about: [
    "I came to product design from three other professions, and I use all of them every day. Music taught me to be one part of something bigger. Hospitality taught me pace. Business taught me to ask what a decision is worth.",
    "I am still learning, and still after the same goal: products that more people, everywhere, can use.",
  ],
  photo: "images/ruta-cutout.webp",
  photoAlt: "Portrait of Ruta Roberts",

  contactTitle: "Contact",
  messageTitle: "Or leave me a message here",
  email: "hello@rutaroberts.com",

  /* Where the message form delivers. Create a free form at formspree.io (or any
     service that accepts JSON), then paste its address here, for example
     "https://formspree.io/f/abcdwxyz".
     While this is empty, the form opens the visitor's own email app instead. */
  formEndpoint: "",

  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/ruta-roberts" },
    { label: "Behance", url: "https://www.behance.net/rutaroberts" },
    // { label: "Resume", url: "resume.pdf" },
  ],
};
