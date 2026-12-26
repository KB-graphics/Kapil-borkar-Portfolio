// EDIT THIS FILE to add or update your portfolio projects.
// Image paths are relative to index.html. Use forward slashes and exact filenames.
// Multiple images: images: ["images/graphic-design/my-project/01.jpg", "images/graphic-design/my-project/02.jpg"]
// Optional: link, linkLabel, image, images, description, tools, wide, theme.
// Only use your own work or material you have permission to publish.

window.PORTFOLIO_PROJECTS = {
  frontend: [
    {
      title: "OSC Professionals",
      type: "Business website",
      description: "Frontend development project listed in my professional experience.",
      image: "images/frontend/osc-professionals.jpg",
      imageAlt: "OSC Professionals logo",
      link: "https://www.oscprofessionals.com/",
      linkLabel: "Live website",
      theme: "visual-one",
      wide: true
    },
    {
      title: "Lab Automate",
      type: "Website",
      description: "Frontend development for a laboratory technology website.",
      image: "images/frontend/lab-automate.jpg",
      imageAlt: "Lab Automate Technologies logo",
      link: "https://labautomate.net/",
      linkLabel: "Live website",
      theme: "visual-two"
    },
    {
      title: "Musik Shack",
      type: "Shopify store",
      description: "E-commerce frontend project listed in my professional experience.",
      image: "images/frontend/musik-shack.jpg",
      imageAlt: "Musik Shack logo",
      link: "https://musikshack.com/",
      linkLabel: "Live website",
      theme: "visual-three"
    },
    {
      title: "Duraflex Body Kits",
      type: "Shopify store",
      description: "Automotive e-commerce frontend project listed in my professional experience.",
      // Supplied image shows Driven by Style LLC. Confirm association before set as the cover.
      // image: "images/frontend/driven-by-style.jpg",
      word: "DURAFLEX",
      link: "https://duraflexbodykits.com/",
      linkLabel: "Live website",
      theme: "visual-four",
      wide: true
    }
    // Add more frontend projects here, separated by a comma.
    // Example:
    // ,{ title: "My website", type: "Responsive website", image: "images/frontend/my-website.jpg",
    //    link: "https://your-live-website.example", linkLabel: "Live website",
    //    description: "Describe your contribution.", tools: ["HTML", "CSS", "JavaScript"], theme: "visual-one" }
  ],

  figma: [
    {
      title: "Sales Assist App",
      type: "App UI design",
      description: "Application UI design project listed in my professional experience.",
      image: "images/figma/sales-assist.png",
      imageAlt: "Sales Assist app icon",
      link: "https://play.google.com/store/apps/details?id=com.oscprofessionals.sales_assistant&hl=en_IN",
      linkLabel: "View app",
      theme: "visual-five",
      wide: true
    }
    // To add a Figma project, insert a comma then the example below with your real details.
    // ,{ title: "Mobile App UI", type: "Figma prototype", description: "Describe your design.",
    //    image: "images/figma/mobile-app/cover.jpg",
    //    images: ["images/figma/mobile-app/screen-01.jpg", "images/figma/mobile-app/screen-02.jpg"],
    //    link: "https://www.figma.com/design/YOUR_REAL_FILE_ID", linkLabel: "View Figma",
    //    tools: ["Figma", "Wireframing", "Prototyping"], theme: "visual-five" }
  ],

  graphic: [
    // Add your own projects below, removing the leading // from your entry.
    // Example:
    // { title: "Brand Identity", type: "Logo & branding",
    //   description: "Describe your client brief and contribution.",
    //   image: "images/graphic-design/brand-identity/cover.jpg",
    //   images: ["images/graphic-design/brand-identity/cover.jpg", "images/graphic-design/brand-identity/mockup.jpg"],
    //   tools: ["Illustrator", "Photoshop"], theme: "visual-one" }
    // You can also drop images into images/graphic-design/ and run sync_gallery.py.
  ]
};
