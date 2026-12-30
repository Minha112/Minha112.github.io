/**
 * Project catalogue for Minha TV.
 *
 * - Each project needs a `features` list, and every feature has its own screenshot.
 * - The GitHub button appears only when `githubUrl` is set. No live demo buttons.
 * - List only features and technologies confirmed in the source code.
 * - The page shows them in this order.
 */
const TRINITY_SHOTS = '/images/projects/trinity-builders';
const NEIGHBORHOOD_SHOTS = '/images/projects/neighborhood-assistance';
const ELLA_SHOTS = '/images/projects/ellas-fitness-center';
const INTERNTRACK_SHOTS = '/images/projects/interntrack';
const AUTOSENSE_SHOTS = '/images/projects/autosense';

export const PROJECTS = [
  {
    id: 'trinity-builders',
    title: 'Trinity Builders',
    kind: 'Construction company website',
    shortDescription:
      'A scroll-driven website for a construction company in Kerala, with a filterable portfolio of its work and a planner that helps visitors outline their future home.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'FastAPI', 'GSAP', 'Lenis'],
    githubUrl: 'https://github.com/Minha112/budget-plnber',
    features: [
      {
        title: 'Animated opening',
        text: 'Five tall image panels part as the visitor scrolls into the site.',
        image: `${TRINITY_SHOTS}/home.webp`,
        alt: 'Trinity Builders home page with five tall building photos behind the headline',
      },
      {
        title: 'A house that builds itself',
        text: 'Scrolling draws a house in six stages, from setting out to handover.',
        image: `${TRINITY_SHOTS}/build-sequence.webp`,
        alt: 'Line drawing of a finished house at stage six of the build sequence',
      },
      {
        title: 'Filterable portfolio',
        text: '36 works in five categories, with a draggable gallery and a detail view for each.',
        image: `${TRINITY_SHOTS}/projects.webp`,
        alt: 'Portfolio page with category filters above photos of two houses',
      },
      {
        title: 'Plan your home',
        text: 'Visitors choose area, floors, finish and extras, then carry the outline into the enquiry form.',
        image: `${TRINITY_SHOTS}/estimator.webp`,
        alt: 'Home planner with choices for area, floors, finish package and extras',
      },
      {
        title: 'Services and enquiries',
        text: 'Six services, backed by a validated enquiry form and a WhatsApp chat button.',
        image: `${TRINITY_SHOTS}/services.webp`,
        alt: 'Services page listing what the company offers',
      },
    ],
  },
  {
    id: 'autosense',
    title: 'AUTOSENSE',
    kind: 'AI-based vehicle emission monitoring',
    shortDescription:
      'AUTOSENSE is an IoT-based vehicle emission monitoring system that detects harmful exhaust gases in real time. Sensor readings are transmitted wirelessly to a web server, while a companion mobile application displays emission levels and alerts drivers when pollution thresholds are exceeded.',
    technologies: ['Python', 'Django', 'Flutter', 'SQLite', 'ESP32', 'Linear Regression'],
    githubUrl: 'https://github.com/Minha112/autosense',
    features: [
      {
        title: 'Driver app',
        text: 'Shows CO, CO₂, NO₂ and temperature results, with daily eco-driving tips.',
        image: `${AUTOSENSE_SHOTS}/app.webp`,
        alt: 'Two app screens: a home screen with an eco-driving tip and a pollution result',
      },
      {
        title: 'Pollution alerts',
        text: 'A dangerous reading triggers a phone notification and is kept in a list.',
        image: `${AUTOSENSE_SHOTS}/alerts.webp`,
        alt: 'High pollution alert beside the app notification list',
      },
      {
        title: 'Sensor hardware',
        text: 'Gas and temperature sensors wired to an ESP32, with a warning LED.',
        image: `${AUTOSENSE_SHOTS}/hardware.webp`,
        alt: 'Circuit board with a gas sensor, a DHT11 sensor, an ESP32 and an LED, each labelled',
      },
      {
        title: 'Trend prediction',
        text: 'Linear Regression uses past readings to estimate future pollution levels.',
        image: `${AUTOSENSE_SHOTS}/system.webp`,
        alt: 'System diagram from the vehicle sensors, through the Django server, to the app and admin website',
      },
      {
        title: 'Admin website',
        text: 'Administrators manage users, answer complaints and send notifications.',
        image: `${AUTOSENSE_SHOTS}/admin.webp`,
        alt: 'Illustration of the admin website with a user table and a complaint reply form',
      },
    ],
  },
  {
    id: 'neighborhood-assistance',
    title: 'Neighborhood Assistance',
    kind: 'Home services platform',
    shortDescription:
      'Residents request help at home, administrators assign the right worker, and workers accept and complete the job. Each role gets its own dashboard.',
    technologies: ['Python', 'Django', 'MySQL', 'Bootstrap', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/Minha112/neighborhood',
    features: [
      {
        title: 'Three roles, one sign-in',
        text: 'Residents, workers and administrators each land on their own dashboard.',
        image: `${NEIGHBORHOOD_SHOTS}/sign-in.webp`,
        alt: 'Sign-in page with links to register as a resident or a worker',
      },
      {
        title: 'Request tracking',
        text: 'Normal or urgent requests are followed from pending to completed, with a demo payment step.',
        image: `${NEIGHBORHOOD_SHOTS}/admin-dashboard.webp`,
        alt: 'Admin dashboard with totals and a table of recent service requests',
      },
      {
        title: 'Worker approval',
        text: 'Workers register with their speciality and can sign in only after an administrator approves them.',
        image: `${NEIGHBORHOOD_SHOTS}/worker-registration.webp`,
        alt: 'Registration form for service providers',
      },
      {
        title: 'Service catalogue',
        text: 'Administrators add service types and switch them on or off.',
        image: `${NEIGHBORHOOD_SHOTS}/services.webp`,
        alt: 'Service types page with a form to add a service and a list of services',
      },
      {
        title: 'Ratings that guide work',
        text: 'Residents rate each job, and the highest-rated available workers are suggested first.',
        image: `${NEIGHBORHOOD_SHOTS}/worker-performance.webp`,
        alt: 'Worker performance page with average rating, reviews and completed jobs',
      },
    ],
  },
  {
    id: 'ellas-fitness-center',
    title: "ELLA's Fitness Center",
    kind: 'Gym management system',
    shortDescription:
      'Members choose a plan and follow their attendance and payments. Administrators manage members, mark attendance, see monthly revenue and send renewal reminders.',
    technologies: ['Python', 'Django', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/Minha112/ELLA-s-Fitness-Center',
    features: [
      {
        title: 'Public home page',
        text: 'Introduces the gym and leads visitors to the plans.',
        image: `${ELLA_SHOTS}/home.webp`,
        alt: "ELLA's Fitness Center home page in black and gold",
      },
      {
        title: 'Membership plans',
        text: 'Members pick 1, 3 or 6 months and activate the plan through a test checkout.',
        image: `${ELLA_SHOTS}/plans.webp`,
        alt: 'Three membership plans with prices and what each one includes',
      },
      {
        title: 'Member dashboard',
        text: 'Plan status, days attended this month and unread alerts in one place.',
        image: `${ELLA_SHOTS}/member-dashboard.webp`,
        alt: 'Member dashboard with membership status and gym activity',
      },
      {
        title: 'Attendance calendar',
        text: 'Morning and evening sessions, marked by an administrator and shown month by month.',
        image: `${ELLA_SHOTS}/attendance.webp`,
        alt: 'Monthly attendance calendar with a summary of days present',
      },
      {
        title: 'Admin dashboard',
        text: 'Members, monthly revenue and daily attendance, with renewal reminders for plans about to expire.',
        image: `${ELLA_SHOTS}/admin-dashboard.webp`,
        alt: 'Admin dashboard with member totals, revenue, attendance and upcoming expirations',
      },
    ],
  },
  {
    id: 'interntrack',
    title: 'InternTrack',
    kind: 'Internship application tracker',
    shortDescription:
      'Applicants find internships, apply with a resume and follow each application. Administrators post openings, review applicants and schedule interviews.',
    technologies: ['Python', 'Django', 'MySQL', 'Chart.js', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/Minha112/internshipapplication-tracker',
    features: [
      {
        title: 'Applicant dashboard',
        text: 'Totals, upcoming interviews and a Chart.js breakdown of every application.',
        image: `${INTERNTRACK_SHOTS}/dashboard.webp`,
        alt: 'Applicant dashboard with application totals and a status chart',
      },
      {
        title: 'Search and apply',
        text: 'Search by title, company or location, then apply with a resume. Repeat applications are blocked.',
        image: `${INTERNTRACK_SHOTS}/jobs.webp`,
        alt: 'Job listings with a search bar and a type filter',
      },
      {
        title: 'Status tracking',
        text: 'Each application moves from applied to interview, offer or rejected.',
        image: `${INTERNTRACK_SHOTS}/tracking.webp`,
        alt: 'Table of applications with interview dates and coloured status labels',
      },
      {
        title: 'Admin dashboard',
        text: 'An overview of users, openings and applications, with tools to manage them.',
        image: `${INTERNTRACK_SHOTS}/admin.webp`,
        alt: 'Admin dashboard with totals for users, jobs, applications and offers',
      },
      {
        title: 'Interview scheduling',
        text: 'Administrators set a date and notes, and the applicant sees the interview on their dashboard.',
        image: `${INTERNTRACK_SHOTS}/interview.webp`,
        alt: 'Form for scheduling an interview with date, status and notes',
      },
    ],
  },
];
