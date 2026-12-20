// ─── Project Data ─────────────────────────────────────────
// Used by index.html ("Some Things I Have Worked On"), projects.html (all
// projects) and project.html (one project). Order here = order on the site,
// and the build number shown on each project (01, 02, ...).
//
// A project's page is project.html?p=<slug>. (Old project.html?id=<n> links
// are mapped to slugs in project.js, so reordering here is safe.)
//
//   slug        URL id (lowercase, dashes, unique)
//   status      "Done" | "WIP"
//   types       e.g. "Design", "Systems Engineering", "Hardware", "Embedded", "Software"
//               (filter buttons on projects.html come from whatever is used)
//   role / period / team   optional lines in the spec sheet
//   summary     short blurb for cards and the list on the home page
//   cover       image used on cards/hero (defaults to images[0])
//   tools       shown as tags
//   stats       "by the numbers" strip on the project page: { value, label }
//   description / challenges / results   a string, or an array of paragraphs   the write-up on the project page
//   footnote    optional small technical note under the write-up (string or array)
//   sections    optional instead of the three above: [{ title, text, points, milestones }]
//               text = string or list of paragraphs, points = bullet list,
//               milestones = [{ code, name }] drawn as a review timeline
//   images      paths, or { src, caption } for a caption in the viewer;
//               leave [] until photos are ready (cards and the page show a placeholder)
//   drawings    optional [{ src, caption }] shown in their own "Engineering drawings" section
//   data        optional CSV shown as an interactive chart beside the video:
//               { src, title, x: { key, label, unit, scale }, series: [{ key, label, unit,
//               digits, summary: "max" | "min", resting: fixed text shown when not hovering,
//               limit: { value, label } }] }
//   video       any YouTube link (watch, youtu.be, embed or /shorts/ — Shorts get a
//               vertical player); youtube / github / live   plain links
//   videoTitle  optional heading for the video section (default "Video")
//   githubLabel optional button text for github (default "GitHub")
//   links       optional extra links: [{ label, href }]
//   download    optional file to download: { label, href, size }
const projects = [
  {
    slug: "nasa-lspace",
    title: "NASA L’SPACE Mission Concept Academy",
    status: "Done",
    types: ["Design", "Systems Engineering"],
    role: "Mechanical Engineer",
    period: "Sep – Dec 2026",
    team: "14 people",
    summary:
      "A NASA-funded workforce development program. Our team took a low-cost, two-rover mission to a permanently shadowed region at the lunar south pole from deriving science goals through Preliminary Design Review.",
    cover: "images/project_Images/LSPACE/rover-iso.webp",
    images: [
      { src: "images/project_Images/LSPACE/rover-iso.webp", caption: "Mothership with the solar decks deployed" },
      { src: "images/project_Images/LSPACE/rover-side.webp", caption: "Mothership side view: six-wheel rocker-bogie suspension" },
      { src: "images/project_Images/LSPACE/rover-front.webp", caption: "Mothership front view" },
      { src: "images/project_Images/LSPACE/mini-rover-iso.webp", caption: "Deployable Mini Rover" },
      { src: "images/project_Images/LSPACE/mini-rover-side.webp", caption: "Mini Rover side view" },
      { src: "images/project_Images/LSPACE/nx-assembly.webp", caption: "Main rover assembly in Siemens NX" },
    ],
    drawings: [
      { src: "images/project_Images/LSPACE/drawing-sheet-1.webp", caption: "Sheet 1: Mini Rover WEB" },
      { src: "images/project_Images/LSPACE/drawing-sheet-2.webp", caption: "Sheet 2: Full rover assembly" },
      { src: "images/project_Images/LSPACE/drawing-sheet-3.webp", caption: "Sheet 3: Mothership WEB" },
      { src: "images/project_Images/LSPACE/drawing-sheet-4.webp", caption: "Sheet 4: Rocker-bogie assembly" },
      { src: "images/project_Images/LSPACE/drawing-sheet-5.webp", caption: "Sheet 5: Side view with payload callouts" },
      { src: "images/project_Images/LSPACE/drawing-sheet-6.webp", caption: "Sheet 6: Avionics layout inside the WEB" },
    ],
    tools: [
      "Siemens NX",
      "Trade Studies",
      "Procurement Planning",
      "Risk Planning",
      "Verification Planning",
    ],
    stats: [
      { value: "15 weeks", label: "NASA-funded program" },
      { value: "13", label: "major deliverables" },
      { value: "14", label: "person team" },
      { value: "2", label: "rovers designed" },
    ],
    sections: [
      {
        title: "Overview",
        text: [
          "Completed a NASA-funded workforce development program in which our team took a space mission concept from deriving science goals through Preliminary Design Review (PDR), following the NASA mission life cycle. We designed a low-cost, two-rover mission to explore a permanently shadowed region at the lunar south pole, gathering science that advances our understanding of the Moon and supports future robotic and human missions.",
          "Attended weekly technical lectures and workshops led by NASA scientists, engineers, and managers, gaining exposure to spacecraft design, mission planning, engineering and teaming practices.",
        ],
      },
      {
        title: "My role",
        points: [
          "Created rover CAD models and engineering drawings in Siemens NX. This included the six-wheel rocker-bogie Mothership, the deployable Mini Rover, and the belly-drop deployment system, with component layout, mass properties, and checks that everything fit the stowed volume.",
          "Ran trade studies on chassis, wheel, deployment, and Mini Rover options against mass, power, cost, and temperature constraints, drawing on flight heritage from MER, Curiosity, and the Apollo LRV. Redesigned the mechanical subsystem to meet reduced mass and volume constraints during a program-directed descope.",
          "Wrote the procurement, risk, and verification plans for the mechanical subsystem, naming primary and backup suppliers and NASA test facilities.",
        ],
      },
      {
        title: "Deliverables",
        text: "Contributed to 13 major program deliverables, including the Science Traceability Matrix (STM), Mission Concept Review (MCR), System Requirements Review (SRR), Mission Design Review (MDR), and Preliminary Design Review (PDR).",
        milestones: [
          { code: "STM", name: "Science Traceability Matrix" },
          { code: "MCR", name: "Mission Concept Review" },
          { code: "SRR", name: "System Requirements Review" },
          { code: "MDR", name: "Mission Design Review" },
          { code: "PDR", name: "Preliminary Design Review" },
        ],
      },
      {
        title: "Team",
        text: "Worked with a 14-person team organized into engineering, science, and programmatics, on interfaces and requirements. Presented the mechanical subsystem at the final PDR.",
      },
      {
        title: "Takeaway",
        text: "The most rewarding part was learning how a mission takes shape long before any hardware exists, and doing it alongside 13 people from disciplines I had never worked with.",
      },
    ],
    video: "https://youtu.be/4kSwdLCb5do",
    videoTitle: "PDR presentation",
    youtube: "",
    github: "",
    live: "",
  },
  {
    slug: "mae-1351",
    title: "MAE 1351 Final Project",
    status: "Done",
    types: ["Design", "Hardware", "Embedded"],
    team: "4 people",
    summary:
      "Designed and 3D printed a fully automated Arduino-controlled mechanism in a team of 4, successfully delivering all three ping pong balls into a target cup from 6 feet away in well under the 30-second limit and earning full extra credit.",
    cover: "images/project_Images/1351/MAE-1351.webp",
    images: [
      "images/project_Images/1351/MAE-1351.webp",
      "images/project_Images/1351/Picture3.webp",
      "images/project_Images/1351/Picture4.webp",
      "images/project_Images/1351/Picture5.webp",
      "images/project_Images/1351/Picture1.webp",
      "images/project_Images/1351/Picture2.webp",
      "images/project_Images/1351/Picture7.webp",
      "images/project_Images/1351/Picture8.webp",
      "images/project_Images/1351/Picture9.webp",
      "images/project_Images/1351/Picture10.webp",
      "images/project_Images/1351/Picture11.webp",
      "images/project_Images/1351/Picture12.webp",
      "images/project_Images/1351/Picture13.webp",
    ],
    tools: ["Arduino", "C++", "3D Printing", "SolidWorks", "SolidWorks Simulation", "GD&T"],
    stats: [
      { value: "4", label: "person team" },
      { value: "6 ft", label: "delivery distance" },
      { value: "30 s", label: "time limit" },
      { value: "3 of 3", label: "balls delivered, full extra credit" },
    ],
    description:
      "In a team of 4, designed and 3D printed a fully automated, battery-powered ball-transfer mechanism controlled by an Arduino, capable of acquiring and delivering ping pong balls into a target cup from 6 feet away within 30 seconds. Integrated DC motors, drive wheels, and buck converters for power regulation into a self-contained system, with Arduino programming handling motor and servo control",
    challenges: [
      "The hard part was that every constraint had to be satisfied at once. The mechanism had to pick up a ping pong ball and get it into a cup 6 feet away in under 30 seconds, start at least a foot clear of both the ball and the cup, run entirely on battery, and do the whole thing from a single button press with nobody touching it after that.",
      "The drive system and the ball pickup geometry took several rounds in SolidWorks. Clearances that looked fine in the model didn't always hold once the parts came off the printer, so we kept adjusting and reprinting until the real thing matched.",
      "Power was the other problem. We used buck converters to regulate voltage to the DC motors and servos, and getting that stable took a lot of trial and error. We browned out more than once and killed an Arduino Mega along the way.",
      "The code was all Arduino C++, timing the motor and servo movements so the sequence ran start to finish on its own. Most of that came down to running the robot, seeing where it drifted, and adjusting the delays.",
    ],
    results:
      "The team delivered a fully autonomous, battery-powered ball-transfer robot that met all competition requirements. It successfully acquired a ping pong ball and deposited it into the target cup from 6 feet away within the 30-second window, clearing the required horizontal obstacle on every run. The final assembly incorporated multiple 3D-printed structural components designed in SolidWorks and simulated using SolidWorks Simulation, a custom buck-converter power circuit, and an Arduino control system handling all motor and servo sequencing. The project earned a 3 out of 2 for transferring more balls than were required, and it served as a practical introduction to the full mechanical-electrical-software integration cycle. We also produced full design documentation, including GD&T drawings, a bill of materials, and a thermal simulation analysis in SolidWorks.",
    video: "https://www.youtube.com/embed/WOMEKv_0r2U?si=bsQVDOBgL1JcOevD",
    youtube: "",
    github: "",
    live: "",
  },
  {
    slug: "f405-drone",
    title: "F405 Drone Build",
    status: "Done",
    types: ["Hardware"],
    summary:
      "Over winter 2025 break, assembled a fully functional drone from components including ESCs, flight controller, motors, and GPS, performing all wiring and soldering. 3D printed custom housings for the flight controller and GPS module, and configured flight parameters and PID tuning in Betaflight",
    cover: "images/project_Images/F405-Drone/F405-Drone.webp",
    images: [
      "images/project_Images/F405-Drone/F405-Drone.webp",
      "images/project_Images/F405-Drone/IMG_0411.webp",
      "images/project_Images/F405-Drone/IMG_0624.webp",
      "images/project_Images/F405-Drone/IMG_0433.webp",
      "images/project_Images/F405-Drone/IMG_0572.webp",
      "images/project_Images/F405-Drone/IMG_0626.webp",
      "images/project_Images/F405-Drone/IMG_5397.webp",
    ],
    tools: ["Betaflight", "ELRS", "BetaFPV Configurator", "Soldering", "3D Printing"],
    stats: [
      { value: "4", label: "A2212 1400KV motors" },
      { value: "55 A", label: "4-in-1 ESC" },
      { value: "5200 mAh", label: "3S LiPo" },
      { value: "10×4.5″", label: "propellers" },
    ],
    description: [
      "Built a fully functional quadcopter from scratch over winter break 2025. Sourced every component myself and 3D printed the mounts for the ESC, flight controller, and GPS.",
      "Soldered four A2212 1400KV brushless motors to a 4-in-1 55A ESC using 18AWG wire with heat-shrunk joints, wired a 1000μF capacitor across the battery leads to suppress voltage spikes, and mounted the RadioLink F722 flight controller, M1000 Pro GPS, and Radiomaster RP3 receiver to the frame.",
      "Configured the full software stack across ELRS Configurator, Betaflight, and BetaFPV Configurator, including firmware flashing, receiver binding, motor direction mapping, and GPS setup.",
    ],
    challenges: [
      "The hardest part was the firmware and software side. Getting the Radiomaster RP3 receiver to bind and talk to the BetaFPV LiteRadio3 transmitter meant working through ELRS Configurator and sorting out firmware version mismatches between the two.",
      "Flashing the RadioLink F722 and setting up Betaflight was its own problem. The FT232RL USB-to-serial adapter had driver issues, port and resource assignments took figuring out, and verifying motor spin directions meant several reflash cycles before anything was stable.",
      "The hardware side came down to working in tight space. Soldering the 4-in-1 ESC with four motor outputs plus battery leads on 18AWG wire left very little room for clean joints.",
      "After killing an Arduino Mega to a power issue on an earlier project, I put a ShortSaver smoke stopper in line before first power-up on this one. It caught a wiring fault before it could do any damage.",
    ],
    results: [
      "Built a fully functional quadcopter from individual components. The system integrates a RadioLink F722 flight controller, a 4-in-1 55A ESC with integrated OSD, four A2212 1400KV brushless motors on 10x4.5-inch propellers, an M1000 Pro GPS, and a Zeee 3S 5200mAh 11.1V LiPo, all configured and tuned in Betaflight.",
      "The build was a hands-on introduction to the full drone pipeline, from mechanical assembly and soldering through firmware configuration and flight testing.",
      "Working through the motor and ESC configuration raised questions the spec sheets couldn't answer. How much thrust do these motors actually produce at a given throttle, how much current do they pull, and how far does the battery voltage sag under load? That led directly to building a motor thrust stand to measure them, which is now complete.",
    ],
    video: "https://www.youtube.com/embed/vT9Ri4sB41k?si=_ZsVtJL3YgJyN4_I",
    youtube:
      "https://youtube.com/playlist?list=PLJGlvDl50mAk4ceH8hQe5lAylQNXesATw&si=uZkgRPRSHkPaOr4F",
    github: "",
    live: "",
  },
  {
    slug: "thrust-stand",
    title: "Motor Thrust Stand",
    status: "Done",
    types: ["Hardware", "Embedded"],
    summary:
      "A real-time motor performance measurement system built around the STM32F446RE. Measures thrust, current draw, and battery voltage simultaneously, streaming data over UART to MATLAB for analysis. Built to characterize the motors from the drone build.",
    cover: "images/project_Images/Thrust-stand/IMG_0952.webp",
    images: [
      "images/project_Images/Thrust-stand/IMG_0952.webp",
      "images/project_Images/Thrust-stand/plot_img.webp",
      "images/project_Images/Thrust-stand/IMG_0943.webp",
      "images/project_Images/Thrust-stand/code_snippet.webp",
      "images/project_Images/Thrust-stand/IMG_0944.webp",
      "images/project_Images/Thrust-stand/IMG_0946.webp",
      "images/project_Images/Thrust-stand/IMG_0948.webp",
      "images/project_Images/Thrust-stand/IMG_0949.webp",
    ],
    tools: [
      "STM32F446RE",
      "STM32CubeIDE",
      "Embedded-C",
      "MATLAB",
      "HX711",
      "ACS758",
      "UART",
      "SPI",
      "3D Printing",
      "Soldering",
      "Physics 2",
      "Pulse-Width-Modulation",
    ],
    stats: [
      { value: "1391.6 g", label: "peak thrust at 14.5 s" },
      { value: "11.98→11.24 V", label: "no-load to minimum under load" },
      { value: "233 W", label: "peak measured power" },
      { value: "6.04 g/W", label: "specific thrust at full throttle" },
    ],
    description:
      "A real-time motor performance measurement system built around the STM32F446RE (NUCLEO-F446RE), directly inspired by the drone build and a desire to actually quantify what the motors are capable of. Measures thrust (g), current draw (A), and battery voltage (V) simultaneously and streams live data over UART at 115200 baud as CSV to MATLAB for analysis and plotting. Thrust is measured via a 10kg cantilever beam load cell with an HX711 24-bit ADC; current via an ACS758 50A linear current sensor; and voltage via a 10kΩ/3kΩ resistor divider scaled to the STM32's 3.3V ADC range. Throttle is controlled by a time-based PWM sweep generated directly by the STM32, ramping from 1000µs to 1800µs over 15 seconds. The frame is built on 2020 aluminum extrusion with 3D printed motor and electronics mounts.",
    challenges: [
      "The hardest part was getting all three sensors running at once without any of them holding up the others. The HX711 load cell amplifier talks over a clocked serial line, the voltage and current sensors are plain analog reads, and all of it had to go out over UART without stalling the main loop.",
      "The HX711 only updates at 10Hz, so most times through the loop there's no new reading waiting. If you sit there waiting for one anyway, the firmware freezes. That's exactly what was happening. The loop would hang, the ESC would lose its signal, and the motor would cut out mid-sweep. The fix was a 50ms timeout on the read: if nothing comes back in time, use the last good value and keep going.",
      "Each sensor had its own calibration problem. The HX711 needed a scale factor of 104.26 counts per gram, which I worked out with known weights, and it tares itself on startup. The ACS758 current sensor picked up so much electrical noise from the motor that I had to average the last 8 readings in firmware to get anything usable. The voltage divider had to be sized to bring the 3S pack's 12.6V down under the 3.3V the ADC can handle, and the firmware runs that ratio backward to get the real pack voltage.",
      "The ESC's PWM range also wasn't what the spec said. The standard 1000 to 2000µs range kept tripping protection cutoffs at high throttle. Testing showed the range it actually accepts is 1000 to 1800µs.",
    ],
    results: [
      "All three channels read cleanly across the full throttle sweep with no cutoffs. Peak thrust came in at 1391 g at 14.5 s, with pack voltage sagging from an 11.98 V no-load baseline to 11.24 V under load, and peak measured power reaching 233 W.",
      "Thrust fell off through the hold, from 1391 g at the peak to 1237 g eleven seconds later, an 11% decline as the pack depleted.",
      "Current brushed the sensor's 20 A ceiling on roughly 10% of samples through the hold, averaging 19.3 A, so true peak current is slightly higher than measured. Excluding saturated samples, specific thrust at full throttle works out to about 6.0 g/W.",
      "The MATLAB script logs timestamped CSV, plots thrust, voltage, and current live, and computes specific thrust in g/W as a derived fourth channel.",
      "The stand still runs on a breadboard, so the wiring is messy and the whole thing isn't portable. A custom PCB would fix both, and a 30 A sensor would clear the saturation ceiling.",
    ],
    data: {
      src: "files/thrust_data_final.csv",
      title: "Throttle sweep",
      x: { key: "time_ms", label: "Time", unit: "s", scale: 0.001 },
      series: [
        { key: "thrust_g", label: "Thrust", unit: "g", digits: 1, summary: "max" },
        { key: "voltage_v", label: "Pack voltage", unit: "V", digits: 2, resting: "11.98 → 11.24 V", zero: false },
        { key: "current_a", label: "Current", unit: "A", digits: 2, summary: "max", limit: { value: 20, label: "sensor limit" } },
      ],
    },
    video: "https://youtube.com/shorts/Fr2AkVqHFy4",
    youtube: "",
    github: "https://github.com/VictoryUlasi/Thrust-Stand",
    live: "",
  },
  {
    slug: "beam-solver",
    title: "Engineering Statics Beam Solver",
    status: "Done",
    types: ["Software"],
    summary:
      "A MATLAB-based structural beam solver for statically determinate pin-roller beams. Takes user-defined point loads and distributed loads, solves for support reactions, and outputs shear force and bending moment diagrams.",
    cover: "images/project_Images/Beam-Solver/plot1.webp",
    images: [
      "images/project_Images/Beam-Solver/plot2.webp",
      "images/project_Images/Beam-Solver/plot1.webp",
    ],
    tools: ["MATLAB", "Engineering Statics"],
    stats: [
      { value: "3×3", label: "equilibrium matrix" },
      { value: "2", label: "load types: point + trapezoidal" },
      { value: "dM/dx = V", label: "moment from integrated shear" },
    ],
    description: [
      "Built a MATLAB solver for statically determinate pin-roller beams while taking Engineering Statics, mostly because I wanted to watch the math work rather than just do it on paper.",
      "It takes user-defined point loads and distributed loads, solves for the support reactions by assembling the equilibrium equations as a matrix system, and plots shear force and bending moment diagrams across the span. You can also pull the shear and moment values at any position along the beam.",
    ],
    challenges: [
      "Getting statics into code was harder than I expected. Writing equilibrium as Ax = b forced me to actually understand what every coefficient in that matrix stood for, which I never had to do solving these by hand.",
      "Distributed loads gave me the most trouble. You can collapse one into an equivalent point load and the reactions come out right, but the shear diagram comes out wrong. It steps instead of ramping. So I had to interpolate the load intensity and keep a running area as I walked down the beam.",
      "Signs were the other thing. Point loads, distributed loads, reactions, they all have to agree, and if one is backwards nothing crashes. You just get a diagram that looks fine and isn't.",
      "The solver evaluates at fixed points along the beam and a user can type in any position they want. It snaps to the nearest one, so the load ends up applied slightly off from where they asked.",
    ],
    results: [
      "The solver works. It takes point loads and trapezoidal distributed loads on a pin-roller beam of any length, assembles a 3x3 equilibrium matrix, and solves it for the support reactions.",
      "Distributed loads get handled two different ways depending on what's being computed. For the reaction solve they collapse to an equivalent point load using the centroid integral. For the shear diagram the solver walks the beam and computes partial trapezoid area at every point, so distributed regions come out as a ramp instead of a single jump.",
      "Moment comes from integrating shear with a cumulative sum, which is just dM/dx = V applied numerically.",
      "Output is a two-panel figure with labeled axes and a zero reference line, and you can query shear and moment at any position along the span.",
      "Right now it only handles pin-roller supports and no applied moments, so fixed and cantilever cases are out of scope.",
    ],
    video: "",
    youtube: "",
    github: "https://github.com/VictoryUlasi/Engineering-Statics-BeamSolver",
    live: "",
  },
  {
    slug: "vector-calculator",
    title: "Vector Calculator + GUI",
    status: "Done",
    types: ["Software"],
    summary:
      "A C++ vector calculator handling both 2D and 3D vectors, with addition, subtraction, scalar multiplication, dot and cross products, magnitude, and angle between vectors. Built first as a command-line tool with Gnuplot visualization, then rebuilt as a Qt desktop application.",
    cover: "images/project_Images/vectory_calculator.webp",
    images: ["images/project_Images/vectory_calculator.webp"],
    tools: ["C++17", "Qt 6", "Gnuplot", "Boost", "Visual Studio", "CMake"],
    stats: [
      { value: "7", label: "vector operations" },
      { value: "2D + 3D", label: "through one interface" },
      { value: "2", label: "apps, one math core" },
    ],
    description: [
      "I built this to reinforce the linear algebra coursework I was taking at the time. It came together in two stages.",
      "The first was a command-line tool. You enter two vectors and choose an operation, and it returns the result. It supports addition, subtraction, scalar multiplication, dot and cross products, magnitude, and the angle between vectors, and it can draw the vectors as arrows.",
      "The second stage rebuilt the interface as a desktop application, with input fields and results that update as values are entered. Checkboxes control what the form exposes: selecting 3D unlocks the z fields, and operations that don't apply to the current input remain disabled.",
    ],
    challenges: [
      "Vectors come in two flavors. A 2D vector has an x and a y, a 3D vector adds a z. Normally that means writing every operation twice, once for each kind. Addition twice, dot product twice, and so on down the list.",
      "I wanted to write each one only once. The program holds whichever kind of vector you handed it and works out which version of the math to run by itself. It also catches mismatches, like trying to take a cross product between a 2D and a 3D vector, before the program even starts rather than crashing partway through.",
      "The console version draws the vectors as arrows using an outside plotting tool. The problem is that vectors can be any length, so a big one runs off the edge of the chart and a tiny one is invisible. I scale both to the same length before drawing, so the picture always fits and you can see the directions clearly even though the sizes aren't to scale.",
    ],
    results: [
      "Two working programs out of one set of math. I wrote the vector operations once and both versions call into the same code, so a fix in the math shows up in both without touching either interface.",
      "The GUI greys things out as you go. Working in 2D locks the z field, and operations that don't apply to what you've entered aren't clickable. There's no way to put it into a state where it would try to compute something invalid.",
      "The console version can draw the vectors. The GUI can't, which is the main thing it's missing.",
    ],
    footnote: [
      "Shared Vector2D and Vector3D classes between a console REPL and a Qt 6 desktop GUI. Plotting via gnuplot-iostream, console only.",
      "Implemented with C++17 std::variant and std::visit, with compile-time type checks. Plotting through gnuplot-iostream.",
    ],
    video: "",
    youtube:
      "https://youtube.com/playlist?list=PLJGlvDl50mAmg3OLYDdICzrSzgk8wiWnX&si=phsbpr7kq-MLmVxn",
    download: { label: "Download for Windows", href: "files/Vector.Installer.exe", size: "28 MB" },
    github: "https://github.com/VictoryUlasi/Vector-Calculator-GUI-",
    githubLabel: "GUI on GitHub",
    links: [{ label: "Console on GitHub", href: "https://github.com/VictoryUlasi/Console-Vector-Calculator" }],
    live: "",
  },
  {
    slug: "library-management",
    title: "Library Management System",
    status: "Done",
    types: ["Software"],
    summary:
      "A C++ console library management system with a menu-driven interface for adding and removing books and users, issuing and returning books, and viewing inventory. Built around three classes (Book, User, and Library) with file I/O so the catalog persists between sessions.",
    cover: "images/project_Images/lib_management.webp",
    images: ["images/project_Images/lib_management.webp"],
    tools: ["C++", "File I/O", "OOP", "Windows API"],
    stats: [
      { value: "3", label: "classes: Book, User, Library" },
      { value: "2", label: "flat-file tables" },
      { value: "20 + 20", label: "sample books + users" },
    ],
    description: [
      "A command-line program for managing a library's books and users. You can add or remove either, check books out and back in, and list the full inventory showing what's currently out.",
      "Everything saves to plain text files, so the catalog is still there the next time you open it. The program reads both files into memory when it starts and writes them back whenever something changes.",
    ],
    challenges: [
      "Saving reliably without a database was the hard part. A text file has no concept of deleting a line, so removing one book means rewriting the entire file from scratch.",
      "Writes were the other problem. The operating system holds written data in a buffer and doesn't always commit it to disk right away, so a crash would lose everything since the last write. I ended up closing and reopening the file after every add, which forces it out immediately.",
      "Input checking was all by hand. Nothing catches bad input for you at this level, so I'm checking characters one at a time to confirm a number is actually a number, and resetting the input stream when someone types something unexpected.",
    ],
    results: [
      "The system works and the data survives between runs. It comes loaded with 20 sample books and 20 sample users so there's something to work with on first launch.",
      "Text files instead of a database was the right call at this size, but it's also the ceiling. Every change rewrites a whole file, which is fine for 20 books and would not be fine for 20,000.",
    ],
    video: "",
    youtube: "",
    github: "https://github.com/VictoryUlasi/Library-Management-System",
    live: "",
  },
  // add more projects here
];

// Shared helpers for the three pages that show projects
const projectUrl = (p) => `project.html?p=${encodeURIComponent(p.slug)}`;
const projectNumber = (p) => String(projects.indexOf(p) + 1).padStart(2, "0");
// YouTube id from a watch / youtu.be / embed / shorts link
const youtubeId = (url) => (/(?:embed\/|shorts\/|youtu\.be\/|[?&]v=)([\w-]{11})/.exec(url || "") || [])[1] || "";
const isYoutubeShort = (url) => /\/shorts\//.test(url || "");
const imageSrc = (img) => (typeof img === "string" ? img : (img && img.src) || "");
const projectCover = (p) => p.cover || imageSrc((p.images || [])[0]);
// 800px copy for grids and cards (made by make_thumbs.py into a thumbs/ folder
// beside each image); the full-size file is only loaded in the viewer
const thumbSrc = (src) => (src && src.startsWith("images/project_Images/") ? src.replace(/\/([^/]+)$/, "/thumbs/$1") : src);
