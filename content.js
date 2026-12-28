/* ALL of the site's words and pictures are in this file.
   To add something, copy an entry in the right list and change it.
   Pictures and videos go in the img folder. See README.md. */
window.SITE = {
  // true shows dashed "to add" boxes. Set to false before sharing with employers.
  preview: false,

  name: "Russell Kasdon",
  headline: "Mechanical Engineering, Rensselaer Polytechnic Institute, Class of 2028",
  intro: "I am a mechanical engineering student with a minor in graphic design. My work covers mechanical design, prototyping and testing. I am seeking a summer 2027 internship in mechanical design, product design or testing.",
  heroImage: { src: "img/braille-hero.webp", alt: "Braille printer with a dark blue acrylic base, a wood card frame and a lime green print head on steel rails", caption: "Braille printer, 2022", link: "#braille-printer" },
  // The button at the top of the home page that plays a short film of the portfolio. Set to null to remove it.
  summary: { label: "View portfolio summary as a video", video: "img/summary.mp4", poster: "img/summary.jpg", note: "75 seconds, no sound" },
  email: "kasdonrussell@gmail.com",
  linkedin: "https://www.linkedin.com/in/russell-kasdon",
  // One-page PDF without phone number or home town. The Resume buttons open it. Set to null to remove them.
  resume: "https://russellkasdon.github.io/Russell_Kasdon_Resume.pdf",

  // Each project has a panel on the home page and its own page (#id).
  // Gallery slides: src + alt + caption. Add cut: true for a picture with its background removed,
  // video: "img/x.mp4" for a clip, or full: true to fill the whole slide.
  engineering: [
    {
      id: "phone-case", explode: "attachment",
      title: "Floating Phone Case",
      meta: "Introduction to Engineering Design, RPI, fall 2026",
      short: "A push-and-twist attachment that joins a removable flotation unit to a waterproof phone case.",
      facts: [["Role", "Attachment design"], ["Team", "7 students"], ["Tools", "Creo, NX, 3D printing in PLA"]],
      summary: "The team developed a waterproof phone case with a removable flotation unit. When the unit detects water, it activates an LED and a buzzer to help the user locate the phone. I designed the attachment that joins the flotation unit to the case, and took it from sketch to CAD to four printed prototypes.",
      hero: { src: "img/phone-halves.webp", alt: "Flotation unit with the female adapter beside the phone case with the male adapter" },
      mechanism: {
        title: "Locking Mechanism",
        steps: [
          { title: "Align", text: "The four prongs of the male adapter line up with the slots in the female adapter." },
          { title: "Push", text: "The prongs press on the spring plate and deflect the cantilever springs beneath it." },
          { title: "Twist", text: "A rotation moves the prongs under the solid part of the rim." },
          { title: "Release", text: "The springs push the plate back up and hold the prongs in recesses under the rim." }
        ],
        note: "Simplified diagram, not to scale"
      },
      versionsTitle: "Prototype Iterations",
      versions: [
        { src: "img/proto-1.webp", alt: "The four parts of the first print: female ring, male adapter, spring base and plate", title: "Prototype 1", status: "22 g. Did not lock.", problem: "Loose tolerances allowed the male adapter to drift. The springs had insufficient room to compress.", change: "Tightened tolerances, relocated the compression space and raised the inner circle." },
        { src: "img/proto-2.webp", alt: "Second print, assembled", title: "Prototype 2", status: "27 g. Functional, did not stay locked.", problem: "Excess compression space left the lock loose, and the springs broke.", change: "Reduced compression space and thickened the springs." },
        { src: "img/proto-3.webp", alt: "Third print, assembled", title: "Prototype 3", status: "24 g. Functional, partially resolved.", problem: "Compression space was still too large, the springs were weak and the openings were narrow.", change: "Reduced the space again, thickened the springs further and widened the openings." },
        { src: "img/phone-halves.webp", alt: "Final adapters mounted on the flotation unit and the phone case", title: "Prototype 4", status: "23 g. Fully functional.", problem: "None found before integration.", change: "Integrated into the final case for system testing." }
      ],
      testsTitle: "Test Results",
      tests: [
        ["Attachment time", "Under 5 seconds", "4 seconds", "Met"],
        ["Gap between case and unit", "Under 1/8 in", "Under 1/8 in", "Met"],
        ["Retention in shoulder-height drop", "No detachment", "Remained attached", "Met"],
        ["Impact resistance", "No damage", "Springs fractured after 5 drops", "Not met"],
        ["Flotation (team)", "10 minutes", "Exceeded 10 minutes", "Met"],
        ["LED and buzzer (team)", "Activate in water", "Both activated", "Met"]
      ],
      clips: [
        { video: "img/phone-attach.mp4", src: "img/phone-attach.jpg", alt: "Attaching the flotation unit to the phone case by hand", caption: "Attachment" },
        { video: "img/phone-drop.mp4", src: "img/phone-drop.jpg", alt: "Dropping the phone and flotation unit from shoulder height", caption: "Drop from shoulder height" },
        { video: "img/phone-water.mp4", src: "img/phone-water.jpg", alt: "The phone and flotation unit floating in a tub with the red LED on", caption: "Flotation and water detection" }
      ],
      points: [
        { title: "Failure Analysis", text: "Impact loads from the housing placed the printed PLA springs in shear. The springs fractured along the layer lines, where a printed part is weakest." },
        { title: "Recommended Revision", text: "For production, I recommended a custom metal spring to replace the printed springs, and injection-molded adapters to eliminate layer lines." }
      ],
      galleryTitle: "Design Record",
      gallery: [
        { src: "img/phone-layers.webp", alt: "Flotation unit, phone case, phone and front frame laid out in order", caption: "Components of the complete case", cut: true },
        { src: "img/attachment-sketch.jpg", alt: "Sketchbook page showing the male attachment, spring plate and female attachment with four cantilever springs", caption: "Sketches of the attachment components", blend: true },
        { src: "img/phone-attachment-cad.jpg", alt: "CAD model of the attachment, shown as a section view and as a full view", caption: "CAD section view and full view" },
        { src: "img/spring-redesign.jpg", alt: "Sketchbook page with the note that the springs need to be made out of metal, above a sketch of a ring with four bent spring arms", caption: "Design for a metal spring, replacing the printed ones", blend: true }
      ]
    },
    {
      id: "combat-robot", explode: "weapon",
      title: "Combat Robot Weapon",
      meta: "RPI Combat Robotics",
      short: "The spinning weapon, belt drive and wheel mounts for a 1 lb vertical spinner. Designed in CAD, not manufactured.",
      facts: [["Role", "Weapon, belt drive and wheel mounts"], ["Class", "1 lb vertical spinner"], ["Tools", "Onshape"], ["Status", "CAD design, not manufactured"]],
      summary: "I modeled the spinning weapon, the belt that drives it from the motor, and the mounts that connect the wheels to the wheel motors.",
      hero: { src: "img/robot-assembly.webp", alt: "CAD assembly of a small combat robot with a blue and gray vertical spinning weapon at the front" },
      points: [
        { title: "Design Challenge", text: "The weapon needed an effective angle of attack, but reshaping the profile shifts its mass. The main constraint was keeping the center of gravity on the axis of rotation." }
      ],
      galleryTitle: "Weapon",
      gallery: [
        { src: "img/robot-weapon-exploded.webp", alt: "Exploded view of the weapon showing a gray center plate between two blue outer plates, one with a grooved pulley", caption: "Exploded view", cut: true },
        { src: "img/robot-weapon.webp", alt: "Assembled weapon with a grooved pulley on one side", caption: "Assembled view", cut: true }
      ]
    },
    {
      id: "balancing-robot", photo: "img/balance-robot.jpg", wrap: true,
      title: "Self-Balancing Robot",
      meta: "Mechatronics class project, RPI, fall 2026",
      short: "A two-wheeled robot kit that stays upright with a PD controller on angle and position. Gains tuned by hand.",
      facts: [["Role", "Controller gain tuning"], ["Team", "Individual, guided class project"], ["Controller", "PD on angle and position"], ["Tools", "Simulink, Arduino"], ["Supplied", "Robot kit and final Simulink model"]],
      summary: "A lab project in which a two-wheeled robot balances like an inverted pendulum. The robot was a kit, and the final Simulink model was supplied by the course. It built on the encoder, gyroscope and accelerometer code used in earlier labs. I selected and tuned the four controller gains that keep the robot upright and in place.",
      hero: { src: "img/balance-cut.webp", alt: "Two-wheeled robot standing upright, with a circuit board mounted between its wheels" },
      clips: [
        { video: "img/balance-robot.mp4", src: "img/balance-robot-still.jpg", alt: "The robot balancing on a desk while a hand nudges it", caption: "Balancing after being nudged by hand" }
      ],
      points: [
        { title: "Gain Selection", text: "I ranked the terms by their effect on staying upright: angle above position, and position above speed. I then adjusted the gains by trial and error until the robot balanced." },
        { title: "Preparatory Labs", text: "Earlier exercises used the encoder, gyroscope and accelerometer. In one, the wheel held its orientation relative to the ground while the rest of the device was rotated." }
      ],
      galleryTitle: "Simulink Model",
      gallery: [
        { src: "img/balance-controller.webp", alt: "Simulink diagram in which position, speed, angle and angular rate are each multiplied by a gain and summed into a motor voltage", caption: "Controller: each state is multiplied by its gain and summed into the motor voltage. Model supplied by the course.", blend: true },
        { src: "img/balance-state.webp", alt: "Simulink diagram in which accelerometer and gyroscope signals pass through calibration to a state estimate", caption: "State estimate from the accelerometer and gyroscope. Model supplied by the course.", blend: true }
      ]
    },
    {
      id: "braille-printer", photo: "img/braille-close.webp",
      title: "Braille Printer",
      meta: "Tufts Engineering Design Lab pre-college program, August 2022",
      short: "A machine that prints typed words in braille on flash cards, for people learning to read braille.",
      facts: [["Role", "Design planning and 3D modeling"], ["Team", "4 students"], ["Build time", "3 days"]],
      summary: "A device for people learning to read braille. The user enters a word, and the machine prints it in braille on a flash card. The team built a working prototype in three days. Its braille output was faint but noticeable.",
      hero: { src: "img/braille-hero.webp", alt: "The completed braille printer" },
      galleryTitle: "Prototype and Planning",
      gallery: [
        { src: "img/braille-close.webp", alt: "Print head, rails and card frame seen from the front", caption: "Print head and card frame", full: true },
        { src: "img/braille-printer.jpg", alt: "The braille printer seen from above", caption: "View from above", full: true },
        { src: "img/braille-sketch.jpg", alt: "Whiteboard sketch of the printer with motors, chain, pin box, rails and track labeled", caption: "Planning sketch, with components grouped by fabrication method", blend: true }
      ]
    }
  ],

  // The Experience page
  photoTodo: "Your photo",
  photo: { src: "img/russell.webp", alt: "Portrait of Russell Kasdon" },
  education: { school: "Rensselaer Polytechnic Institute", place: "Troy, NY", degree: "Bachelor of Science in Mechanical Engineering, minor in graphic design", when: "Expected 2028", gpa: "4.0" },
  experience: [
    { title: "Radar Design Intern", org: "Raytheon (RTX), Tewksbury, MA", when: "Summer 2026", points: [
      "Designed a manual swivel-tilt positioning mechanism, from early concepts through motion requirements.",
      "Modeled custom parts and assemblies in CAD, and verified clearances, interfaces and motion.",
      "Selected materials based on strength, tolerance and application requirements.",
      "Analyzed mass properties and center of gravity to balance movement about each axis.",
      "Developed a prototype ducting solution and a thermal and airflow data collection plan.",
      "Produced engineering drawings with GD&T, tolerances and bills of materials."
    ] },
    { title: "Advanced Integrated Surface Sensors Intern", org: "Raytheon (RTX), Tewksbury, MA", when: "Summer 2025", points: [
      "Performed return-on-investment and cost-benefit analysis of equipment.",
      "Reviewed component manufacturing processes for compatibility and cost reduction.",
      "Worked with engineering teams to gather production data and evaluate manufacturing constraints."
    ] }
  ],
  skills: [
    ["Mechanical", "Mechanical design, mechanisms, prototyping, material selection, tolerance analysis, GD&T, FEA, mechatronics"],
    ["CAD", "Siemens NX, Creo, Onshape, SolidWorks (basic), engineering drawings"],
    ["Fabrication", "3D printing, machine shop, laser cutting, design for manufacturing"],
    ["Testing and electronics", "Sensors, Arduino, electronic instrumentation, data collection and analysis"],
    ["Programming", "Python, Java, MATLAB and Simulink"],
    ["Graphic design and animation", "Adobe Illustrator, InDesign and After Effects, Procreate"]
  ],

  logos: [
    { src: "img/logo-tennis.webp", alt: "Navy and gold logo of a tennis player in a headband swinging a racket", caption: "High school tennis team" },
    { src: "img/logo-band.webp", alt: "Neon-style logo reading Lunatic Neighbor, with a microphone for the L", caption: "Lunatic Neighbor, band", glow: true },
    { src: "img/logo-medisolve.webp", alt: "Medi-Solve Legacy logo with a stethoscope running through the lettering", caption: "Medi-Solve Legacy, consulting company" }
  ],
  // Design projects, in page order. Each one is a section with a title, meta and text, then any of:
  //   rows: pictures side by side, edge to edge, never cropped. big: true gives a picture the full width on phones.
  //   gallery: swipeable slides. A slide can be one picture, a row: [...] of pictures, or a scene with a poem beside it.
  //   objects: pictures of objects side by side with a shadow.
  // last: true puts the section below the animation. link is the short name in the list at the top of the page. tone picks the background: mist, sky, ice, blue or night.
  design: [
    {
      id: "journey-through-color", link: "Journey Through Color", tone: "night",
      title: "Journey Through Color",
      meta: "Life in Color, RPI. Adobe Illustrator and InDesign.",
      text: "A fold-out book on color theory, written and illustrated for the course. A traveler passes through five scenes, and each scene uses one color scheme to express one word.",
      rows: [[{ src: "img/color-cover.webp", alt: "Front and back covers of Journey Through Color, joined by one dashed path past a balloon, a kraken, a train, a castle and a wagon", caption: "Front and back covers", big: true }]],
      gallery: [
        { scene: "Quiet", scheme: "Analogous", src: "img/color-quiet.webp", alt: "A hot air balloon over a sleeping town at night, in blue and violet", caption: "Analogous", text: "Blue, blue-violet and violet. Low contrast between neighboring hues keeps the night scene calm.", poem: ["A city at night", "devoid of all commotion", "quiet and at peace"] },
        { scene: "Aggressive", scheme: "Complementary", src: "img/color-aggressive.webp", alt: "A red-orange kraken pulling a ship under in a blue-green storm", caption: "Complementary", text: "Red-orange against blue-green. Opposite hues give the highest contrast, which intensifies the battle.", poem: ["The splinter of wood", "thrown overboard in the sea", "oh aggressive beast"] },
        { scene: "Crisp", scheme: "Split-complementary", src: "img/color-crisp.webp", alt: "A blue steam train passing through red and orange autumn trees", caption: "Split-complementary", text: "Blue with red-orange and yellow-orange. The contrast produces distinct, crisp edges.", poem: ["The crunch of leaves", "steam billowing through the air", "how crisp autumn is"] },
        { scene: "Magnificent", scheme: "Tertiary triad", src: "img/color-magnificent.webp", alt: "A wizard riding a red dragon that breathes fire beside a violet castle", caption: "Tertiary triad", text: "Red-orange, yellow-green and blue-violet. Three evenly spaced hues carry equal weight.", poem: ["To soar over earth", "upon the wondrous wyvern", "so magnificent"] },
        { scene: "Bleak", scheme: "Monochromatic", src: "img/color-bleak.webp", alt: "An abandoned covered wagon and an animal skull in a yellow-orange desert", caption: "Monochromatic", text: "A single yellow-orange hue in tints, shades and tones. Darker values drain the energy from the landscape.", poem: ["Another setback", "The journey is far too long", "Our future is bleak"] }
      ]
    },
    {
      id: "matrix-ii", link: "Matrix II album cover", tone: "sky",
      title: "Matrix II Album Cover",
      meta: "Typography, RPI. Adobe Illustrator.",
      text: "The front and back of an album cover about the typeface Matrix II and its designer, Zuzana Licko. The back presents the type family, its three forms of the lowercase g and its 45-degree serifs.",
      rows: [[
        { src: "img/album-front.webp", alt: "Album front: Matrix II, 1986, Zuzana Licko, with green brackets around a grid of white and green ornaments", caption: "Front", big: true },
        { src: "img/album-back.webp", alt: "Album back: alphabets, three versions of the letter g, a history of the typeface and a portrait of Zuzana Licko", caption: "Back", big: true }
      ]]
    },
    {
      id: "type-alignment", link: "Type alignment", tone: "blue",
      title: "Type Alignment",
      meta: "Typography, RPI. Adobe Illustrator.",
      text: "Six layouts of one passage, each with a different approach to alignment. The words are from Pale Blue Dot by Carl Sagan.",
      gallery: [
        { caption: "Layouts 1 and 2", row: [{ src: "img/dot-1.webp", alt: "Layout 1: lines aligned to both sides of a vertical headline", caption: "Layout 1", big: true }, { src: "img/dot-2.webp", alt: "Layout 2: two justified columns with key phrases enlarged in blue", caption: "Layout 2", big: true }] },
        { caption: "Layouts 3 and 4", row: [{ src: "img/dot-3.webp", alt: "Layout 3: lines of text radiating from a space probe", caption: "Layout 3", big: true }, { src: "img/dot-4.webp", alt: "Layout 4: text set in rings around a center point, with a rocket", caption: "Layout 4", big: true }] },
        { caption: "Layouts 5 and 6", row: [{ src: "img/dot-5.webp", alt: "Layout 5: small text blocks placed among the planets", caption: "Layout 5", big: true }, { src: "img/dot-6.webp", alt: "Layout 6: overlapping lines with a gold record behind them", caption: "Layout 6", big: true }] }
      ]
    },
    {
      id: "form-studies", link: "Point, line and type", tone: "mist",
      title: "Point, Line and Type",
      meta: "Introduction to Graphic Design, RPI. Adobe Illustrator.",
      text: "Five studies that each build an image from one element: circles, straight lines or letters.",
      gallery: [
        { scene: "Circles", scheme: "Point study", src: "img/study-dots-blue.webp", alt: "Blue and white circles of many sizes on black", caption: "Point study", text: "Circles in three colors and many sizes form rings around a few large centers." },
        { scene: "Curves from lines", scheme: "Line study", src: "img/study-line-grid.webp", alt: "Nine squares in which straight lines form curves", caption: "Line study", text: "Every line is straight. Their crossings produce the curves, and alternating squares reverse black and white." },
        { scene: "City", scheme: "Line study", src: "img/study-line-city.webp", alt: "City block in two-point perspective with yellow windows", caption: "Line study in perspective", text: "A city block drawn in two-point perspective, with line weight and one color separating the buildings." },
        { scene: "Balance in points", scheme: "Point and typography study", src: "img/study-balance-dots.webp", alt: "The word balance inside a circle of dots, half black and half white", caption: "Balance, point study", text: "The word balance sits within a ring of circles that reverses from white on black to black on white at the center." },
        { scene: "Balance in letters", scheme: "Typography study", src: "img/study-balance-scale.webp", alt: "The letters of the word balance arranged as a tilting scale", caption: "Balance, typography study", text: "The letters of the word balance form the parts of a tilting scale." }
      ]
    },
    {
      id: "business-card", link: "Business card", tone: "ice",
      title: "Business Card",
      meta: "Introduction to Graphic Design, RPI. Adobe InDesign.",
      text: "A personal business card built around the RK logo.",
      objects: [
        { src: "img/card-front.webp", alt: "Front of a blue business card with the RK logo and the name Russell Kasdon", caption: "Business card, front" },
        { src: "img/card-back.webp", alt: "Back of the business card with the RK logo, name, title, website and email beside blue chevrons", caption: "Business card, back" }
      ]
    },
    {
      id: "board-game", link: "Board game", tone: "sky", last: true,
      title: "Through the Decades Board Game",
      text: "A complete, playable game designed for a history course. It includes digital artwork, more than 60 cards, 3D-printed pieces and a full set of rules.",
      gallery: [
        { src: "img/game-box.webp", alt: "Blue game box and printed rules", caption: "Box and rules", cut: true },
        { src: "img/game-board.webp", alt: "The game board, with a path through the 1950s to the 1980s", caption: "Game board", cut: true },
        { src: "img/game-pieces.webp", alt: "Four gold 3D-printed pieces, including a football and a television", caption: "3D-printed pieces", cut: true },
        { src: "img/game-cards.webp", alt: "Cards showing people from each decade", caption: "Cards", cut: true }
      ]
    }
  ],
  designTodo: "",

  // Example: { title: "Bouncing Lamp", text: "What it was for", video: "img/lamp.mp4", poster: "img/lamp.jpg" }
  // Or use link: "https://youtu.be/..." with a poster picture instead of video.
  animation: [
    { title: "Searing Point", text: "Title sequence for a fictional cooking competition show. Made in Adobe After Effects for 2D Motion Graphics, RPI. The credits are part of the fiction: they use the names of friends, with permission, who did not work on the project.", video: "img/title-sequence.mp4", poster: "img/title-sequence.jpg" },
    { title: "Sleep Deprivation", text: "Stylized public service announcement. Made in Adobe After Effects for 2D Motion Graphics, RPI.", video: "img/psa-sleep.mp4", poster: "img/psa-sleep.jpg", captions: "img/psa-sleep.vtt" }
  ],
  animationTodo: "",

  realism: [
    { title: "Tennis Shoe", text: "Realism study of a shoe compressing a ball against the court.", drawing: "img/tennis-shoe-drawing.jpg", photo: "img/tennis-shoe-photo.jpg" },
    { title: "Drawing in Progress", text: "A drawing of a drawing in progress. Friends each chose an item for the trunk before leaving for college.", drawing: "img/trunk-drawing.jpg", photo: "img/trunk-photo.jpg" },
    { title: "Cookies", text: "An early realism study.", drawing: "img/cookies-drawing.jpg", photo: "img/cookies-photo.jpg" }
  ],
  // Add caption: "..." to an artwork to show words under it.
  art: [
    { src: "img/art-eye.jpg", alt: "Close-up collage of a green eye in brown paper tones" },
    { src: "img/art-harbor.jpg", alt: "Harbor at sunset in purple and pink" },
    { src: "img/art-dog-collage.jpg", alt: "Collage of a yellow dog on a blue background" },
    { src: "img/art-lamp.jpg", alt: "Real lamp, coffee cup, book and glasses made to look like a painting" },
    { src: "img/art-cans.jpg", alt: "Stack of seltzer cans drawn with construction lines" },
    { src: "img/art-shepherd.jpg", alt: "Colored pencil portrait of a dog holding a ball" },
    { src: "img/art-cherry.jpg", alt: "Cherry blossom tree beside a temple" },
    { src: "img/art-tophat.jpg", alt: "Blue dog wearing a top hat" },
    { src: "img/art-relax.jpg", alt: "The word Relax drawn as three-dimensional characters" }
  ],

  hobbies: [
    { title: "Tennis", text: "Member of the RPI Tennis Club and former high school varsity captain. Coached students ages 3 to 15 at the Corinthian Yacht Club in Marblehead, MA, in summer 2023.", image: { src: "img/tennis-shoe-drawing.jpg", alt: "Drawing of a tennis shoe pressing a ball against a blue court" } },
    { title: "Volleyball", text: "Recreational player. The drawing shows a backyard court with a fallen net.", image: { src: "img/volleyball-drawing.jpg", alt: "Drawing of a volleyball and a fallen net in a backyard", focus: "85% 50%" } },
    { title: "Curling", text: "Public Relations Chair for RPI Curling, responsible for advertising and club involvement.", narrow: true, image: { src: "img/curling.jpg", alt: "Russell Kasdon crouched on the ice, holding the yellow handle of a curling stone and looking down the sheet", focus: "50% 35%" } },
    { title: "Combat Robotics", text: "Weapon and drivetrain design for RPI Combat Robotics.", image: null, link: "#combat-robot" },
    { title: "Diving and Math Team", text: "Captain of both teams at Lynnfield High School.", image: null, todo: "A photo, or another interest to feature instead" }
  ]
};
