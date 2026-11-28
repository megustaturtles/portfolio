// ============================================================
//  ALL PROJECTS LIVE HERE.
//  Both the home page and the Projects page are built from this list.
//
//  To ADD a project:    copy one { ... } block, paste it, change the text.
//  To REMOVE a project: delete its whole { ... } block.
//  To REORDER:          move blocks up or down. They show in this order.
//
//  Fields:
//    id        short name with no spaces, used in the link (projects/#id)
//    category  "hardware" or "software"
//    title     project name
//    summary   one sentence, shown in the box on the home page
//    details   one or more paragraphs for the Projects page, each in "quotes"
//    tools     tags shown under the description
//    image     picture path from the top of the site, e.g. "images/robot.jpg"
//              use "string-art" for the drawn string art picture
//              leave it out for a plain grey box
//    imageAlt  short description of the picture, for screen readers
//    link      { text: "...", url: "..." }, or leave it out for no link
//
//  Watch the commas: every field line and every } between projects
//  ends with a comma.
// ============================================================

const PROJECTS = [
  {
    id: "swerve",
    category: "hardware",
    title: "Differential swerve drive (FTC)",
    summary: "A FTC drivetrain where every wheel drives and steers independently.",
    details: [
      "A swerve drivetrain for FIRST Tech Challenge where each wheel can drive and steer independently. Each module uses two motors working together: spin them the same way to drive, opposite ways to turn the wheel.",
      "I wrote the control code in Java: velocity PID on each motor, feedforward for steering, motor mixing, and filtering on the absolute encoders. I also calculated the scrub torque needed to turn a wheel in place, to check the motors could handle it, and tuned everything live with a telemetry dashboard."
    ],
    tools: ["Java", "FTC SDK", "GoBILDA", "PID control"],
    image: "images/swerve.svg",
    imageAlt: "Diagram of a robot chassis with four steerable wheel modules",
    link: { text: "Watch it drive", url: "#" }
  },

  {
    id: "string-art",
    category: "software",
    title: "String art generator",
    summary: "A Python program that turns any photo into a thread pattern.",
    details: [
      "A Python program that turns a photo into string art. It places pins around a circle, then picks one thread at a time, choosing whichever line best matches the darkest parts of the image. The output is a numbered list of pins to follow and a printable PDF template.",
      "It started as an experiment in MATLAB and grew into a full Python project."
    ],
    tools: ["Python", "Pillow", "scikit-image", "ReportLab"],
    image: "string-art",
    link: { text: "View on GitHub", url: "https://github.com/megustaturtles/idkwheretherepowentforstringart" }
  },

  // Copy this template to add a new project (remove the // at the start of each line):
  // {
  //   id: "my-new-project",
  //   category: "software",
  //   title: "My new project",
  //   summary: "One sentence about it.",
  //   details: ["A paragraph about what it is and what I did."],
  //   tools: ["Python"],
  //   image: "images/my-new-project.jpg",
  //   imageAlt: "What the picture shows",
  //   link: { text: "View on GitHub", url: "https://github.com/..." }
  // },
];
