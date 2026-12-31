/*
 * WEBSITE CONTENT — Ali Oghabian
 * Edit this file to update descriptions, links, affiliations and projects.
 * HTML, styles.css and app.js define the layout. No build step is required.
 * Change a link's URL in the quotes; preserve commas and quotation marks.
 */
window.SITE = {
  name: "Ali Oghabian",
  degree: "PhD",
  tagline: "Bioinformatics & scientific computing",
  role: "Postdoctoral researcher",
  bio: "Postdoctoral researcher and specialist in bioinformatics and scientific computing with over 15 years of experience in computational life sciences, scientific software development and large-scale multi-omics data analysis, including genomics and transcriptomics. Experienced in developing bioinformatics workflows, interactive scientific applications and computational methods, translating biological and biomedical questions into computational solutions, training researchers and collaborating across scientific disciplines.",
  portrait: "assets/portrait.jpg",
  portraitAlt: "Portrait of Ali Oghabian",
  // OPTIONAL: add a short personal research statement, or leave empty to hide it.
  quote: "",
  // OPTIONAL: enter a public professional email address. Leave empty to hide.
  email: "",
  links: {
    github: "https://github.com/gacatag",
    orcid: "https://orcid.org/0000-0002-7136-2960",
    pubmed: "https://pubmed.ncbi.nlm.nih.gov/?sort=date&term=Oghabian%20A&cauthor_id=42129625",
    linkedin: "https://www.linkedin.com/in/ali-oghabian-10431a400",
    researchgate: "https://www.researchgate.net/profile/Ali-Oghabian?ev=hdr_xprf",
    x: "https://x.com/gacatag",
    bluesky: "https://bsky.app/profile/gacatag.bsky.social",
    blog: "https://gacatag.blogspot.com/",
    // When you add your updated CV PDF to the website root, change this to "cv.pdf".
    // You can also use an absolute link to a publicly available CV.
    cv: "cv.html"
  },
  // Add entries by copying an object below and editing its values.
  tools: [
    {
      name: "MyoSpliceAtlas",
      category: "Interactive research application",
      description: "An interactive atlas for exploring alternative splicing across adult and fetal skeletal and cardiac muscle.",
      url: "http://psivis.it.helsinki.fi:3838/MyoSpliceAtlas-Presentation/",
      linkLabel: "Open MyoSpliceAtlas",
      tags: ["RNA splicing", "Transcriptomics", "R Shiny"]
    },
    {
      name: "IntEREst",
      category: "R/Bioconductor package",
      description: "IntEREst (Intron-Exon Retention Estimator) enables the quantification of intron retention and exon–exon junction read levels in RNA-seq data. It supports comparisons of these levels within and across samples and allows the detection of previously unannotated intron retention events.",
      url: "https://bioconductor.org/packages/release/bioc/html/IntEREst.html",
      linkLabel: "View on Bioconductor",
      publicationUrl: "https://pubmed.ncbi.nlm.nih.gov/29642843/",
      tags: ["Alternative splicing", "Intron retention", "RNA-seq", "R/Bioconductor"]
    }
  ],
  sideProjects: [
    {
      name: "Prayer Time Alignment",
      category: "Interactive web application",
      description: "Compare daily Islamic prayer times in two cities. Keep one prayer at its local time and align the others using the intervals from a reference city. This is especially useful at high latitudes, where daylight hours vary widely across seasons.",
      url: "prayer_time_alignment/",
      linkLabel: "Open application",
      openInNewTab: true,
      links: [
        ["Shiny source code", "https://github.com/gacatag/prayer_time_alignment"],
        ["adhan R package", "https://github.com/gacatag/adhan"]
      ],
      tags: ["R Shiny", "R", "Prayer times", "Geographic alignment"],
      illustration: "assets/prayer-times.svg"
    },
    {
      name: "oghabian.com",
      category: "Personal website",
      description: "I built this Nordic-inspired website to share my research, scientific software and personal projects. I used AI-assisted development to create a responsive site with HTML, CSS and JavaScript. GitHub Pages publishes updates automatically.",
      url: "https://github.com/gacatag/oghabian.com",
      linkLabel: "View source code",
      tags: ["HTML", "CSS", "JavaScript", "AI-assisted development", "GitHub Pages"],
      illustration: "assets/personal-site.svg"
    }
  ],
  labs: [
    {
      name: "Biogerontology and Translational Health Research",
      institution: "University of Jyväskylä",
      group: "Prof. Eija Laakkonen’s research group",
      description: "Research on aging and health, including molecular and transcriptomic changes associated with menopause and muscle aging.",
      url: "https://www.jyu.fi/en/research-groups/biogerontology-and-translational-health-research-eija-laakkonens-research-group"
    },
    {
      name: "MyoFin Laboratory",
      institution: "Folkhälsan Research Center",
      group: "Genetics and neuromuscular disease research",
      description: "Research on transcriptome regulation, alternative splicing and skeletal muscle disease, with a focus on understanding molecular mechanisms of neuromuscular disorders.",
      url: "https://research.folkhalsan.fi/genetics/myofin"
    }
  ],
  interests: [
    "Bioinformatics & scientific computing",
    "RNA sequencing & transcriptomics",
    "Alternative splicing & isoform regulation",
    "Skeletal & cardiac muscle aging",
    "Computational methods & scientific software"
  ],
  // Homepage tile descriptions. Titles are in app.js, links above.
  tileDescriptions: {
    tools: "Explore bioinformatics tools, workflows and scientific applications.",
    publications: "Scientific publications and research outputs.",
    research: "Research interests and current laboratory affiliations.",
    blog: "Explore my personal blog.",
    projects: "Personal software, creative coding and experiments with emerging technologies."
  },
  footer: "Ali Oghabian"
};
