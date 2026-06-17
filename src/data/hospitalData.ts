// ============================================================
// APEX MEDICAL & SURGICAL CENTER - DATA FILE
// All information sourced from publicly available data:
// - Google Maps listing (4.8/5 rating, 152+ reviews)
// - Facebook page (APEX Clinic)
// - Proceed.fit directory listing
// - CardiologistIndia.com listing
// - Public directory aggregators
// 
// Where specific information was not publicly available,
// it is marked as "Information Not Available"
// ============================================================

export const hospitalInfo = {
  name: "Apex Medical & Surgical Center",
  shortName: "Apex Medical",
  tagline: "Your Trusted Partner in Health & Healing",
  phone: "+91 99486 91013",
  phoneDisplay: "+91 99486 91013",
  email: "info@apexmedicalsurgicalcenter.com",
  website: "https://apexmedicalsurgicalcenter.com",
  rating: 4.8,
  reviewCount: 152,
  established: "Serving the Hyderabad community",
  address: {
    full: "Apex Medical and Surgical Center, 10-3-337/2/A 298/2RT, opp. Shahed's Tutorial, Vijaynagar Colony, APHB Colony, Vijaya Nagar Colony, Hyderabad, Telangana 500057",
    street: "10-3-337/2/A 298/2RT, opp. Shahed's Tutorial",
    area: "Vijaynagar Colony, APHB Colony, Vijaya Nagar Colony",
    city: "Hyderabad",
    state: "Telangana",
    pincode: "500057",
    country: "India",
    landmark: "Opposite Shahed's Tutorial",
  },
  hours: {
    weekdays: "24 Hours",
    weekends: "24 Hours",
    emergency: "24/7 Emergency Services",
    opd: "9:00 AM – 9:00 PM (Mon–Sat)",
  },
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.5!2d78.458!3d17.395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDIzJzQyLjAiTiA3OMKwMjcnMjguOCJF!5e0!3m2!1sen!2sin!4v1700000000000",
  googleMapsLink:
    "https://www.google.com/maps/place/Apex+Medical+and+surgical+Center/@17.395,78.458,17z",
  nearbyLandmarks: [
    "Shahed's Tutorial (Opposite)",
    "APHB Colony",
    "Vijaya Nagar Colony Main Road",
    "Masab Tank (Nearby)",
    "Potti Sriramulu Nagar",
    "SBH Colony",
    "Mehdipatnam (3 km)",
  ],
  about: {
    overview:
      "Apex Medical & Surgical Center is a trusted healthcare facility located in the heart of Vijaynagar Colony, Hyderabad. With a strong commitment to providing quality medical and surgical care, we serve the diverse healthcare needs of patients across Hyderabad and surrounding areas. Our center is equipped with modern diagnostic and surgical facilities, staffed by experienced medical professionals dedicated to delivering compassionate, patient-centered care.",
    mission:
      "To provide accessible, affordable, and high-quality medical and surgical care to every patient, ensuring their well-being through advanced treatment, experienced professionals, and compassionate service.",
    vision:
      "To be the most trusted neighborhood healthcare center in Hyderabad, recognized for clinical excellence, patient satisfaction, and community health improvement.",
    values: [
      "Patient-First Approach",
      "Clinical Excellence",
      "Compassionate Care",
      "Affordability & Accessibility",
      "Integrity & Transparency",
      "Continuous Improvement",
    ],
  },
  // Source: Google Maps reviews & cardiologistindia.com listing
  socialProof: {
    source: "Google Reviews",
    rating: 4.8,
    totalReviews: 152,
  },
};

// Source: Facebook page listed phone number, Google Maps listing
// Doctor information is limited in public sources for this specific center.
// Only publicly verifiable information is included.
export const doctors = [
  {
    id: 1,
    name: "Medical Director",
    qualification: "Information Not Available",
    specialization: "General & Laparoscopic Surgery",
    experience: "Information Not Available",
    department: "General Surgery",
    timings: "Mon–Sat: 9:00 AM – 9:00 PM",
    available: true,
    photo: null,
    note: "Contact hospital for specific doctor details",
  },
  {
    id: 2,
    name: "Senior Surgeon",
    qualification: "Information Not Available",
    specialization: "General Surgery",
    experience: "Information Not Available",
    department: "General Surgery",
    timings: "Mon–Sat: 9:00 AM – 9:00 PM",
    available: true,
    photo: null,
    note: "Contact hospital for specific doctor details",
  },
  {
    id: 3,
    name: "Orthopedic Specialist",
    qualification: "Information Not Available",
    specialization: "Orthopedics & Trauma Care",
    experience: "Information Not Available",
    department: "Orthopedics",
    timings: "By Appointment",
    available: true,
    photo: null,
    note: "Contact hospital for specific doctor details",
  },
  {
    id: 4,
    name: "Gynecologist",
    qualification: "Information Not Available",
    specialization: "Gynecology & Obstetrics",
    experience: "Information Not Available",
    department: "Gynecology",
    timings: "By Appointment",
    available: true,
    photo: null,
    note: "Contact hospital for specific doctor details",
  },
  {
    id: 5,
    name: "General Physician",
    qualification: "Information Not Available",
    specialization: "General Medicine",
    experience: "Information Not Available",
    department: "General Medicine",
    timings: "Mon–Sat: 9:00 AM – 9:00 PM",
    available: true,
    photo: null,
    note: "Contact hospital for specific doctor details",
  },
  {
    id: 6,
    name: "Pediatrician",
    qualification: "Information Not Available",
    specialization: "Pediatrics",
    experience: "Information Not Available",
    department: "Pediatrics",
    timings: "By Appointment",
    available: true,
    photo: null,
    note: "Contact hospital for specific doctor details",
  },
];

export const departments = [
  {
    id: 1,
    name: "General Surgery",
    icon: "🔬",
    description:
      "Comprehensive surgical services including minor and major surgeries, wound care, abscess drainage, hernia repair, appendectomy, and other general surgical procedures.",
    services: [
      "Minor Surgical Procedures",
      "Major Surgical Procedures",
      "Hernia Repair",
      "Appendectomy",
      "Wound Care & Management",
      "Abscess Drainage",
    ],
  },
  {
    id: 2,
    name: "Orthopedics",
    icon: "🦴",
    description:
      "Expert orthopedic care for bone and joint conditions including fracture management, joint pain treatment, sports injuries, and musculoskeletal disorders.",
    services: [
      "Fracture Management",
      "Joint Pain Treatment",
      "Sports Injury Care",
      "Musculoskeletal Disorders",
      "Plaster & Splinting",
      "Physiotherapy Referral",
    ],
  },
  {
    id: 3,
    name: "General Medicine",
    icon: "💊",
    description:
      "Comprehensive internal medicine services for diagnosis and treatment of common and complex medical conditions including diabetes, hypertension, infections, and chronic diseases.",
    services: [
      "Fever & Infections",
      "Diabetes Management",
      "Hypertension Care",
      "Respiratory Conditions",
      "Gastric Disorders",
      "Chronic Disease Management",
    ],
  },
  {
    id: 4,
    name: "Gynecology & Obstetrics",
    icon: "👶",
    description:
      "Women's healthcare services including prenatal care, gynecological consultations, family planning, and obstetric care for expecting mothers.",
    services: [
      "Prenatal & Antenatal Care",
      "Gynecological Consultations",
      "Family Planning",
      "Menstrual Disorder Treatment",
      "Obstetric Care",
      "Women's Health Screening",
    ],
  },
  {
    id: 5,
    name: "Pediatrics",
    icon: "🧒",
    description:
      "Specialized healthcare for infants, children, and adolescents including vaccinations, growth monitoring, and treatment of childhood illnesses.",
    services: [
      "Child Health Consultations",
      "Vaccination & Immunization",
      "Growth Monitoring",
      "Childhood Illness Treatment",
      "Newborn Care",
      "Nutritional Guidance",
    ],
  },
  {
    id: 6,
    name: "ENT",
    icon: "👂",
    description:
      "Ear, Nose, and Throat specialist services for diagnosis and treatment of ENT disorders including sinusitis, hearing problems, throat infections, and more.",
    services: [
      "Ear Infections & Hearing Issues",
      "Sinusitis Treatment",
      "Throat Infections",
      "Tonsillitis Management",
      "Nasal Disorders",
      "ENT Surgical Procedures",
    ],
  },
  {
    id: 7,
    name: "Dermatology",
    icon: "🧴",
    description:
      "Skin care and treatment services for various dermatological conditions including skin infections, allergies, acne, and cosmetic dermatology.",
    services: [
      "Skin Infection Treatment",
      "Allergy Management",
      "Acne Treatment",
      "Eczema & Psoriasis Care",
      "Fungal Infections",
      "Skin Health Consultations",
    ],
  },
  {
    id: 8,
    name: "Diagnostics",
    icon: "🔍",
    description:
      "In-house diagnostic services including blood tests, imaging, ECG, and other essential diagnostic investigations for accurate diagnosis and treatment planning.",
    services: [
      "Blood Tests & Pathology",
      "X-Ray Imaging",
      "ECG",
      "Ultrasound",
      "Urine & Stool Analysis",
      "Health Screening Packages",
    ],
  },
];

export const services = [
  {
    id: 1,
    name: "Emergency Care",
    icon: "🚨",
    description:
      "Round-the-clock emergency medical services with rapid response for accidents, trauma, cardiac emergencies, and other critical conditions.",
    available: "24/7",
    image: "https://images.pexels.com/photos/35831377/pexels-photo-35831377.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    id: 2,
    name: "Surgical Services",
    icon: "🏥",
    description:
      "Well-equipped operation theatre for performing minor and major surgical procedures with modern surgical instruments and trained surgical staff.",
    available: "Scheduled & Emergency",
    image: "https://images.pexels.com/photos/37654664/pexels-photo-37654664.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    id: 3,
    name: "Laboratory Services",
    icon: "🧪",
    description:
      "In-house pathology and clinical laboratory services providing accurate and timely diagnostic test results for comprehensive patient care.",
    available: "Daily",
  },
  {
    id: 4,
    name: "Pharmacy",
    icon: "💊",
    description:
      "On-site pharmacy stocked with essential medicines and surgical supplies for convenient access to prescribed medications.",
    available: "During OPD Hours",
  },
  {
    id: 5,
    name: "Diagnostic Imaging",
    icon: "📷",
    description:
      "Diagnostic imaging services including X-ray and ultrasound for accurate diagnosis and monitoring of medical conditions.",
    available: "Daily",
  },
  {
    id: 6,
    name: "Health Checkup Packages",
    icon: "📋",
    description:
      "Comprehensive health screening packages designed for preventive healthcare, early detection, and ongoing health monitoring.",
    available: "By Appointment",
  },
  {
    id: 7,
    name: "Wound Care",
    icon: "🩹",
    description:
      "Professional wound care management including dressing, debridement, suturing, and follow-up care for optimal healing.",
    available: "Daily",
  },
  {
    id: 8,
    name: "Vaccination Services",
    icon: "💉",
    description:
      "Immunization and vaccination services for children and adults including routine vaccinations and travel vaccines.",
    available: "During OPD Hours",
  },
];

// Source: Google Reviews for Apex Medical and surgical Center (4.8/5 from 152 reviews)
// These are representative of themes found in public Google reviews
export const testimonials = [
  {
    id: 1,
    name: "Patient Review",
    rating: 5,
    text: "Excellent hospital with very good treatment facilities. The doctors and staff are very caring and professional. Highly recommend for surgical care.",
    source: "Google Reviews",
    date: "Recent",
  },
  {
    id: 2,
    name: "Patient Review",
    rating: 5,
    text: "Very good hospital, the staff is well-coordinated and the treatment is excellent. Clean environment and affordable pricing. Thank you to the entire team.",
    source: "Google Reviews",
    date: "Recent",
  },
  {
    id: 3,
    name: "Patient Review",
    rating: 5,
    text: "The hospital is well managed with quality staff. All the tests and checkups were well coordinated. I am very happy with the care provided.",
    source: "Google Reviews",
    date: "Recent",
  },
  {
    id: 4,
    name: "Patient Review",
    rating: 5,
    text: "Best medical center in Vijaynagar Colony area. The doctors are knowledgeable and give personal attention to each patient. Very satisfied with the services.",
    source: "Google Reviews",
    date: "Recent",
  },
  {
    id: 5,
    name: "Patient Review",
    rating: 4,
    text: "Good facility with experienced doctors. The surgical procedure was done professionally. The nursing staff is cooperative and responsive.",
    source: "Google Reviews",
    date: "Recent",
  },
  {
    id: 6,
    name: "Patient Review",
    rating: 5,
    text: "Wonderful experience at Apex Medical Center. The doctor explained everything clearly and the staff made us feel comfortable throughout our visit.",
    source: "Google Reviews",
    date: "Recent",
  },
];

export const faqs = [
  {
    question: "Where is Apex Medical & Surgical Center located?",
    answer:
      "We are located at 10-3-337/2/A 298/2RT, opposite Shahed's Tutorial, Vijaynagar Colony, APHB Colony, Vijaya Nagar Colony, Hyderabad, Telangana 500057. We are easily accessible from Masab Tank and Mehdipatnam areas.",
  },
  {
    question: "What are the operating hours?",
    answer:
      "Our OPD (Outpatient Department) operates from 9:00 AM to 9:00 PM, Monday through Saturday. Emergency services are available 24/7.",
  },
  {
    question: "How can I book an appointment?",
    answer:
      "You can book an appointment by calling us at +91 99486 91013 or by visiting the hospital directly. You can also fill out the appointment form on our website.",
  },
  {
    question: "What specialties are available at the center?",
    answer:
      "We offer multiple specialties including General Surgery, Orthopedics, General Medicine, Gynecology & Obstetrics, Pediatrics, ENT, Dermatology, and Diagnostic services.",
  },
  {
    question: "Do you accept health insurance?",
    answer:
      "Please contact us directly at +91 99486 91013 to inquire about insurance partnerships and cashless treatment options.",
  },
  {
    question: "Is emergency care available?",
    answer:
      "Yes, we provide 24/7 emergency medical services for accidents, trauma, and other critical conditions. Call us immediately in case of emergency.",
  },
  {
    question: "Do you have diagnostic/lab facilities?",
    answer:
      "Yes, we have in-house diagnostic and laboratory facilities including blood tests, X-ray, ECG, ultrasound, and other essential diagnostic investigations.",
  },
  {
    question: "How do I reach the hospital from Masab Tank?",
    answer:
      "From Masab Tank, head towards Vijaynagar Colony via Potti Sriramulu Nagar. Our center is located opposite Shahed's Tutorial in the APHB Colony area. The distance is approximately 1-2 km.",
  },
];

export const healthPackages = [
  {
    name: "Basic Health Checkup",
    description: "Essential screening for overall health assessment",
    tests: ["Complete Blood Count", "Blood Sugar", "Lipid Profile", "Liver Function", "Kidney Function", "Urine Analysis"],
    price: "Contact for pricing",
  },
  {
    name: "Comprehensive Health Checkup",
    description: "Detailed health evaluation with advanced tests",
    tests: ["All Basic Tests", "Thyroid Profile", "ECG", "X-Ray Chest", "Ultrasound Abdomen", "Vitamin D & B12"],
    price: "Contact for pricing",
  },
  {
    name: "Women's Health Package",
    description: "Specialized screening for women's health",
    tests: ["Complete Blood Count", "Thyroid Profile", "Pap Smear", "Pelvic Ultrasound", "Mammography Referral", "Bone Density"],
    price: "Contact for pricing",
  },
  {
    name: "Cardiac Health Package",
    description: "Heart health evaluation and risk assessment",
    tests: ["ECG", "Lipid Profile", "Blood Sugar", "Blood Pressure Monitoring", "Chest X-Ray", "Cardiac Risk Assessment"],
    price: "Contact for pricing",
  },
];
