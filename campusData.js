const campusData = {
    nodes: {
        "entrance": { id: "entrance", name: "Main Campus Entrance", x: 50, y: 90, type: "gateway", orbit: "central" },
        "admission": { id: "admission", name: "Admission Cell (Gateway Portal)", x: 50, y: 80, type: "admin", orbit: "central" },
        "plaza": { id: "plaza", name: "Main Campus Plaza", x: 50, y: 65, type: "hub", orbit: "central" },
        "canteen": { id: "canteen", name: "Canteen & Dining (Sustenance Station)", x: 40, y: 65, type: "food", orbit: "central" },
        "library": { id: "library", name: "Central Library (Stellar Knowledge Repository)", x: 50, y: 50, type: "academic", orbit: "central" },
        "conference": { id: "conference", name: "Conference Hall (Symposium Sphere)", x: 60, y: 65, type: "academic", orbit: "central" },
        
        // --- CSE Orbit (East) ---
        "cse_hub": { id: "cse_hub", name: "CSE Main Corridor", x: 80, y: 50, type: "hub", orbit: "cse" },
        "cse_hod": { id: "cse_hod", name: "CSE HOD Office", x: 85, y: 50, type: "admin", orbit: "cse" },
        "cse_lab_path": { id: "cse_lab_path", name: "CSE Labs Corridor", x: 90, y: 40, type: "hub", orbit: "cse" },
        "cse_ds_lab": { id: "cse_ds_lab", name: "Data Structures & Algorithms Lab", x: 95, y: 35, type: "lab", orbit: "cse" },
        "cse_web_lab": { id: "cse_web_lab", name: "Web Development Lab", x: 100, y: 35, type: "lab", orbit: "cse" },
        "cse_db_lab": { id: "cse_db_lab", name: "Database Management Lab", x: 95, y: 40, type: "lab", orbit: "cse" },
        "cse_os_lab": { id: "cse_os_lab", name: "Operating Systems Lab", x: 100, y: 40, type: "lab", orbit: "cse" },
        "cse_net_lab": { id: "cse_net_lab", name: "Computer Networks Lab", x: 95, y: 45, type: "lab", orbit: "cse" },
        "cse_prog_hub": { id: "cse_prog_hub", name: "Programming Hub (24/7)", x: 100, y: 45, type: "lab", orbit: "cse" },
        
        "cse_lt_path": { id: "cse_lt_path", name: "CSE Lecture Theaters", x: 80, y: 35, type: "hub", orbit: "cse" },
        "cse_auditorium": { id: "cse_auditorium", name: "Main CSE Auditorium", x: 75, y: 30, type: "academic", orbit: "cse" },
        "cse_sem1": { id: "cse_sem1", name: "Seminar Hall 1", x: 80, y: 30, type: "academic", orbit: "cse" },
        "cse_sem2": { id: "cse_sem2", name: "Seminar Hall 2", x: 85, y: 30, type: "academic", orbit: "cse" },

        // --- Civil Orbit (North) ---
        "civil_hub": { id: "civil_hub", name: "Civil Engineering Wing", x: 50, y: 20, type: "hub", orbit: "civil" },
        "civil_hod": { id: "civil_hod", name: "Civil HOD Office", x: 50, y: 15, type: "admin", orbit: "civil" },
        "civil_lab_path": { id: "civil_lab_path", name: "Civil Labs Corridor", x: 40, y: 15, type: "hub", orbit: "civil" },
        "civil_struct_lab": { id: "civil_struct_lab", name: "Structural Analysis Lab", x: 35, y: 10, type: "lab", orbit: "civil" },
        "civil_conc_lab": { id: "civil_conc_lab", name: "Concrete Technology Lab", x: 35, y: 15, type: "lab", orbit: "civil" },
        "civil_surv_lab": { id: "civil_surv_lab", name: "Surveying & GIS Lab", x: 35, y: 20, type: "lab", orbit: "civil" },
        "civil_fluid_lab": { id: "civil_fluid_lab", name: "Fluid Mechanics Lab", x: 30, y: 10, type: "lab", orbit: "civil" },
        "civil_testing": { id: "civil_testing", name: "Materials Testing Center", x: 30, y: 15, type: "lab", orbit: "civil" },
        
        "civil_lt_path": { id: "civil_lt_path", name: "Civil Design & Theaters", x: 60, y: 15, type: "hub", orbit: "civil" },
        "civil_auditorium": { id: "civil_auditorium", name: "Main Civil Auditorium", x: 65, y: 10, type: "academic", orbit: "civil" },
        "civil_design1": { id: "civil_design1", name: "Design Studio 1", x: 65, y: 15, type: "academic", orbit: "civil" },
        "civil_design2": { id: "civil_design2", name: "Design Studio 2", x: 65, y: 20, type: "academic", orbit: "civil" },

        // --- EE Orbit (West) ---
        "ee_hub": { id: "ee_hub", name: "EE Main Corridor", x: 20, y: 50, type: "hub", orbit: "ee" },
        "ee_hod": { id: "ee_hod", name: "EE HOD Office", x: 15, y: 50, type: "admin", orbit: "ee" },
        "ee_lab_path": { id: "ee_lab_path", name: "EE Labs Corridor", x: 10, y: 40, type: "hub", orbit: "ee" },
        "ee_machines_lab": { id: "ee_machines_lab", name: "Electrical Machines Lab", x: 5, y: 35, type: "lab", orbit: "ee" },
        "ee_power_lab": { id: "ee_power_lab", name: "Power Systems Lab", x: 5, y: 40, type: "lab", orbit: "ee" },
        "ee_control_lab": { id: "ee_control_lab", name: "Control Systems Lab", x: 5, y: 45, type: "lab", orbit: "ee" },
        "ee_high_voltage": { id: "ee_high_voltage", name: "High Voltage Lab", x: 0, y: 35, type: "lab", orbit: "ee" },
        "ee_renewable": { id: "ee_renewable", name: "Renewable Energy Zone", x: 0, y: 40, type: "lab", orbit: "ee" },
        
        "ee_lt_path": { id: "ee_lt_path", name: "EE Lecture Theaters", x: 20, y: 35, type: "hub", orbit: "ee" },
        "ee_auditorium": { id: "ee_auditorium", name: "Main EE Auditorium", x: 15, y: 30, type: "academic", orbit: "ee" },
        "ee_sem1": { id: "ee_sem1", name: "EE Seminar Hall 1", x: 20, y: 30, type: "academic", orbit: "ee" },
        "ee_innov": { id: "ee_innov", name: "Electronics Innovation Hub", x: 25, y: 30, type: "academic", orbit: "ee" },

        // --- AIML Orbit (Central-East) ---
        "aiml_hub": { id: "aiml_hub", name: "AIML Innovation Zone", x: 70, y: 75, type: "hub", orbit: "aiml" },
        "aiml_hod": { id: "aiml_hod", name: "AIML HOD Office", x: 75, y: 75, type: "admin", orbit: "aiml" },
        "aiml_lab_path": { id: "aiml_lab_path", name: "AIML Labs Corridor", x: 85, y: 70, type: "hub", orbit: "aiml" },
        "aiml_ml_lab": { id: "aiml_ml_lab", name: "Machine Learning Lab", x: 90, y: 65, type: "lab", orbit: "aiml" },
        "aiml_nlp_lab": { id: "aiml_nlp_lab", name: "NLP Lab", x: 90, y: 70, type: "lab", orbit: "aiml" },
        "aiml_robotics": { id: "aiml_robotics", name: "Robotics & AI Lab", x: 90, y: 75, type: "lab", orbit: "aiml" },
        "aiml_gpu": { id: "aiml_gpu", name: "GPU Server Farm", x: 95, y: 65, type: "lab", orbit: "aiml" },
        "aiml_research": { id: "aiml_research", name: "AI Research Center", x: 95, y: 70, type: "lab", orbit: "aiml" },
        
        "aiml_lt_path": { id: "aiml_lt_path", name: "AIML Lecture Theaters", x: 80, y: 85, type: "hub", orbit: "aiml" },
        "aiml_auditorium": { id: "aiml_auditorium", name: "Main AIML Auditorium", x: 85, y: 90, type: "academic", orbit: "aiml" },
        "aiml_ai_theater": { id: "aiml_ai_theater", name: "AI Innovation Theater", x: 80, y: 90, type: "academic", orbit: "aiml" },

        // --- Mechanical Orbit (South) ---
        "me_hub": { id: "me_hub", name: "Mechanical Wing", x: 30, y: 80, type: "hub", orbit: "me" },
        "me_hod": { id: "me_hod", name: "ME HOD Office", x: 25, y: 80, type: "admin", orbit: "me" },
        "me_lab_path": { id: "me_lab_path", name: "ME Labs & Workshops", x: 20, y: 90, type: "hub", orbit: "me" },
        "me_thermo_lab": { id: "me_thermo_lab", name: "Thermodynamics Lab", x: 15, y: 85, type: "lab", orbit: "me" },
        "me_fluid_lab": { id: "me_fluid_lab", name: "ME Fluid Mechanics Lab", x: 15, y: 90, type: "lab", orbit: "me" },
        "me_ic_engines": { id: "me_ic_engines", name: "IC Engines Lab", x: 15, y: 95, type: "lab", orbit: "me" },
        "me_cad": { id: "me_cad", name: "CAD/CAM Center", x: 10, y: 85, type: "lab", orbit: "me" },
        "me_workshop": { id: "me_workshop", name: "Manufacturing Workshop", x: 10, y: 90, type: "lab", orbit: "me" },
        
        "me_lt_path": { id: "me_lt_path", name: "ME Lecture Theaters", x: 40, y: 90, type: "hub", orbit: "me" },
        "me_auditorium": { id: "me_auditorium", name: "Main ME Auditorium", x: 45, y: 95, type: "academic", orbit: "me" },
        "me_design_theater": { id: "me_design_theater", name: "Design Lab Theater", x: 40, y: 95, type: "academic", orbit: "me" },
    },
    
    edges: [
        { from: "entrance", to: "admission", distance: 100 },
        { from: "admission", to: "plaza", distance: 150 },
        { from: "plaza", to: "canteen", distance: 100 },
        { from: "plaza", to: "conference", distance: 120 },
        { from: "plaza", to: "library", distance: 150 },
        
        // Connections from Plaza to Orbits
        { from: "library", to: "civil_hub", distance: 300 },
        { from: "plaza", to: "cse_hub", distance: 250 },
        { from: "plaza", to: "ee_hub", distance: 250 },
        { from: "plaza", to: "aiml_hub", distance: 200 },
        { from: "plaza", to: "me_hub", distance: 200 },
        
        // CSE Paths
        { from: "cse_hub", to: "cse_hod", distance: 20 },
        { from: "cse_hub", to: "cse_lab_path", distance: 50 },
        { from: "cse_hub", to: "cse_lt_path", distance: 60 },
        { from: "cse_lab_path", to: "cse_ds_lab", distance: 30 },
        { from: "cse_lab_path", to: "cse_web_lab", distance: 40 },
        { from: "cse_lab_path", to: "cse_db_lab", distance: 35 },
        { from: "cse_lab_path", to: "cse_os_lab", distance: 40 },
        { from: "cse_lab_path", to: "cse_net_lab", distance: 45 },
        { from: "cse_lab_path", to: "cse_prog_hub", distance: 50 },
        { from: "cse_lt_path", to: "cse_auditorium", distance: 30 },
        { from: "cse_lt_path", to: "cse_sem1", distance: 20 },
        { from: "cse_lt_path", to: "cse_sem2", distance: 25 },
        
        // Civil Paths
        { from: "civil_hub", to: "civil_hod", distance: 20 },
        { from: "civil_hub", to: "civil_lab_path", distance: 60 },
        { from: "civil_hub", to: "civil_lt_path", distance: 50 },
        { from: "civil_lab_path", to: "civil_struct_lab", distance: 30 },
        { from: "civil_lab_path", to: "civil_conc_lab", distance: 25 },
        { from: "civil_lab_path", to: "civil_surv_lab", distance: 30 },
        { from: "civil_lab_path", to: "civil_fluid_lab", distance: 40 },
        { from: "civil_lab_path", to: "civil_testing", distance: 35 },
        { from: "civil_lt_path", to: "civil_auditorium", distance: 40 },
        { from: "civil_lt_path", to: "civil_design1", distance: 20 },
        { from: "civil_lt_path", to: "civil_design2", distance: 25 },
        
        // EE Paths
        { from: "ee_hub", to: "ee_hod", distance: 20 },
        { from: "ee_hub", to: "ee_lab_path", distance: 50 },
        { from: "ee_hub", to: "ee_lt_path", distance: 55 },
        { from: "ee_lab_path", to: "ee_machines_lab", distance: 30 },
        { from: "ee_lab_path", to: "ee_power_lab", distance: 25 },
        { from: "ee_lab_path", to: "ee_control_lab", distance: 30 },
        { from: "ee_lab_path", to: "ee_high_voltage", distance: 40 },
        { from: "ee_lab_path", to: "ee_renewable", distance: 45 },
        { from: "ee_lt_path", to: "ee_auditorium", distance: 40 },
        { from: "ee_lt_path", to: "ee_sem1", distance: 20 },
        { from: "ee_lt_path", to: "ee_innov", distance: 30 },
        
        // AIML Paths
        { from: "aiml_hub", to: "aiml_hod", distance: 20 },
        { from: "aiml_hub", to: "aiml_lab_path", distance: 45 },
        { from: "aiml_hub", to: "aiml_lt_path", distance: 50 },
        { from: "aiml_lab_path", to: "aiml_ml_lab", distance: 25 },
        { from: "aiml_lab_path", to: "aiml_nlp_lab", distance: 30 },
        { from: "aiml_lab_path", to: "aiml_robotics", distance: 35 },
        { from: "aiml_lab_path", to: "aiml_gpu", distance: 40 },
        { from: "aiml_lab_path", to: "aiml_research", distance: 45 },
        { from: "aiml_lt_path", to: "aiml_auditorium", distance: 30 },
        { from: "aiml_lt_path", to: "aiml_ai_theater", distance: 25 },
        
        // ME Paths
        { from: "me_hub", to: "me_hod", distance: 20 },
        { from: "me_hub", to: "me_lab_path", distance: 60 },
        { from: "me_hub", to: "me_lt_path", distance: 55 },
        { from: "me_lab_path", to: "me_thermo_lab", distance: 30 },
        { from: "me_lab_path", to: "me_fluid_lab", distance: 25 },
        { from: "me_lab_path", to: "me_ic_engines", distance: 35 },
        { from: "me_lab_path", to: "me_cad", distance: 40 },
        { from: "me_lab_path", to: "me_workshop", distance: 50 },
        { from: "me_lt_path", to: "me_auditorium", distance: 35 },
        { from: "me_lt_path", to: "me_design_theater", distance: 25 }
    ],

    intents: {
        // Core Facilities
        "admission": ["admission", "new student", "registration", "gateway"],
        "conference": ["conference", "auditorium", "meeting", "symposium"],
        "library": ["library", "study", "books", "stellar knowledge"],
        "canteen": ["canteen", "food", "hungry", "eat", "cafe", "sustenance"],
        
        // CSE Intents
        "cse_ds_lab": ["data structures", "ds lab", "algorithms lab"],
        "cse_web_lab": ["web dev", "web lab", "html"],
        "cse_db_lab": ["dbms", "database", "sql"],
        "cse_os_lab": ["os lab", "operating systems"],
        "cse_net_lab": ["network", "cisco", "cn lab"],
        "cse_prog_hub": ["programming hub", "coding", "24/7", "hackathon"],
        "cse_auditorium": ["cse auditorium", "cse main theater"],
        "cse_sem1": ["cse seminar 1", "cse sem 1"],
        
        // Civil Intents
        "civil_struct_lab": ["structural analysis", "structure lab"],
        "civil_conc_lab": ["concrete", "cement"],
        "civil_surv_lab": ["surveying", "gis"],
        "civil_fluid_lab": ["civil fluid", "hydraulics"],
        "civil_testing": ["material testing", "mtc"],
        "civil_auditorium": ["civil auditorium", "civil main theater"],
        "civil_design1": ["design studio 1", "civil design 1"],
        
        // EE Intents
        "ee_machines_lab": ["electrical machines", "motors"],
        "ee_power_lab": ["power systems", "grid"],
        "ee_control_lab": ["control systems"],
        "ee_high_voltage": ["high voltage", "hvl"],
        "ee_renewable": ["renewable", "solar"],
        "ee_auditorium": ["ee auditorium", "electrical auditorium"],
        "ee_innov": ["electronics innovation", "circuit hub"],
        
        // AIML Intents
        "aiml_ml_lab": ["machine learning lab", "ml lab"],
        "aiml_nlp_lab": ["nlp", "natural language"],
        "aiml_robotics": ["aiml robotics", "ai robotics"],
        "aiml_gpu": ["gpu", "server farm", "compute cluster"],
        "aiml_research": ["ai research", "research center"],
        "aiml_auditorium": ["aiml auditorium", "ai main theater"],
        "aiml_ai_theater": ["ai innovation theater"],
        
        // ME Intents
        "me_thermo_lab": ["thermodynamics", "heat transfer"],
        "me_fluid_lab": ["me fluid", "mechanical fluid"],
        "me_ic_engines": ["ic engines", "combustion"],
        "me_cad": ["cad/cam", "cad center", "cam"],
        "me_workshop": ["workshop", "manufacturing workshop", "machine shop", "cnc"],
        "me_auditorium": ["me auditorium", "mechanical auditorium"],
        "me_design_theater": ["design lab theater"]
    },

    proTips: {
        "cse_prog_hub": "The Programming Hub is open 24/7! Don't forget your ID for late access.",
        "cse_ds_lab": "The DS Lab usually has afternoon slots (2-5 PM) with fewer students.",
        "admission": "Admission Cell is open 9 AM - 5:30 PM on weekdays. After registration, visit our Central Library & Coffee Lounge to ease into campus life!",
        "conference": "Check-in desk opens 30 minutes before your meeting. AV & IT support available.",
        "aiml_gpu": "Server Farm entrance has level access, no steps. Book your compute time via the JIET portal.",
        "library": "24-Hour Study Area is open - silent zone with maximum quiet. Great for late-night exam prep.",
        "canteen": "Try the South Indian counter, it's a campus favorite! Open until 8:30 PM.",
        "civil_testing": "Safety goggles are mandatory in the Materials Testing Center.",
        "ee_high_voltage": "Warning: Unauthorized access is strictly prohibited. Ensure instructor supervision.",
        "me_workshop": "Steel-toed boots are recommended if you are handling heavy machinery today."
    }
};

window.campusData = campusData;
