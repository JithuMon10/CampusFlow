export const mockStudents = [
    {
        id: 1,
        name: "Aarav Sharma",
        class: "S4CS1",
        technicalSkills: ["Python", "Django", "React"],
        familiarWith: ["Docker", "AWS"],
        hobbies: ["Photography", "Traveling"],
        place: "Kochi",
        email: "aarav.s@college.edu",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aarav"
    },
    {
        id: 2,
        name: "Diya Menon",
        class: "S6EC",
        technicalSkills: ["Verilog", "MATLAB", "C++"],
        familiarWith: ["Arduino", "IoT"],
        hobbies: ["Reading", "Classical Dance"],
        place: "Trivandrum",
        email: "diya.m@college.edu",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Diya"
    },
    {
        id: 3,
        name: "Arjun Nair",
        class: "S2EEE",
        technicalSkills: ["AutoCAD", "C", "Basic Electronics"],
        familiarWith: ["Simulink"],
        hobbies: ["Football", "Gaming"],
        place: "Calicut",
        email: "arjun.n@college.edu",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun"
    },
    {
        id: 4,
        name: "Nandana Verma",
        class: "S8CC",
        technicalSkills: ["Java", "Spring Boot", "MySQL"],
        familiarWith: ["Kubernetes", "Jenkins"],
        hobbies: ["Singing", "Writing"],
        place: "Thrissur",
        email: "nandana.v@college.edu",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nandana"
    },
    {
        id: 5,
        name: "Rohan Kumar",
        class: "S4CS2",
        technicalSkills: ["JavaScript", "Node.js", "MongoDB"],
        familiarWith: ["Git", "Postman"],
        hobbies: ["Cricket", "Movies"],
        place: "Kollam",
        email: "rohan.k@college.edu",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan"
    },
    {
        id: 6,
        name: "Ananya Gupta",
        class: "S6CC",
        technicalSkills: ["UI/UX", "Figma", "HTML/CSS"],
        familiarWith: ["React", "Tailwind"],
        hobbies: ["Painting", "Design"],
        place: "Bangalore",
        email: "ananya.g@college.edu",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya"
    },
    {
        id: 7,
        name: "Karthik Reddy",
        class: "S2EC",
        technicalSkills: ["Python", "Machine Learning"],
        familiarWith: ["TensorFlow", "Pandas"],
        hobbies: ["Chess", "Coding"],
        place: "Hyderabad",
        email: "karthik.r@college.edu",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Karthik"
    },
    {
        id: 8,
        name: "Meera Iyer",
        class: "S8EEE",
        technicalSkills: ["Power Systems", "MATLAB"],
        familiarWith: ["ETAP"],
        hobbies: ["Yoga", "Gardening"],
        place: "Chennai",
        email: "meera.i@college.edu",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Meera"
    },
    {
        id: 9,
        name: "Abhinav Pillai",
        class: "S4CC",
        technicalSkills: ["Flutter", "Dart", "Firebase"],
        familiarWith: ["Android Studio"],
        hobbies: ["Traveling", "Vlogging"],
        place: "Alappuzha",
        email: "abhinav.p@college.edu",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Abhinav"
    },
    {
        id: 10,
        name: "Sana Fatima",
        class: "S6CS1",
        technicalSkills: ["Cybersecurity", "Linux", "Networking"],
        familiarWith: ["Wireshark", "Metasploit"],
        hobbies: ["Reading", "Puzzles"],
        place: "Malappuram",
        email: "sana.f@college.edu",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sana"
    },
    {
        id: 11,
        name: "Vishnu Das",
        class: "S2CS2",
        technicalSkills: ["C++", "Data Structures"],
        familiarWith: ["VS Code"],
        hobbies: ["Gaming", "anime"],
        place: "Palakkad",
        email: "vishnu.d@college.edu",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vishnu"
    },
    {
        id: 12,
        name: "Lakshmi Priya",
        class: "S8EC",
        technicalSkills: ["Embedded Systems", "C"],
        familiarWith: ["Keil", "Proteus"],
        hobbies: ["Music", "Cooking"],
        place: "Kottayam",
        email: "lakshmi.p@college.edu",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lakshmi"
    },
    // ... generating more students programmatically in the API route for efficiency
    // or I can expand this list to 100 if needed, but for a mock, a generated list + these static ones is better.
];

// Helper to generate more students
const firstNames = ["Aditya", "Bhavya", "Chetan", "Devika", "Eashan", "Farah", "Gautam", "Hamsa", "Ishaan", "Jhanvi", "Kabir", "Liya", "Manish", "Neha", "Omkar", "Pooja", "Qasim", "Riya", "Sahil", "Tanvi", "Uday", "Varun", "Waseem", "Xavier", "Yash", "Zoya"];
const lastNames = ["Rao", "Patel", "Singh", "Chaudhary", "Mishra", "Joshi", "Bhat", "Desai", "Mehta", "Shah", "Khan", "Ali", "Thomas", "George", "Mathew", "John", "Zacharia", "Paul", "Kurian", "Varghese"];
const classes = ["S2CC", "S2CS1", "S2CS2", "S2EC", "S2EEE", "S4CC", "S4CS1", "S4CS2", "S4EC", "S4EEE", "S6CC", "S6CS1", "S6CS2", "S6EC", "S6EEE", "S8CC", "S8CS1", "S8CS2", "S8EC", "S8EEE"];
const skills = ["Python", "Java", "C++", "JavaScript", "React", "Node.js", "HTML/CSS", "SQL", "Flutter", "Swift", "Kotlin", "Go", "Rust", "PHP"];
const tools = ["Git", "Docker", "AWS", "Firebase", "Figma", "Canva", "Postman", "VS Code", "Android Studio", "Unity"];
const hobbiesList = ["Reading", "Gaming", "Traveling", "Photography", "Music", "Dance", "Cooking", "Writing", "Sports", "Coding", "Art", "Movies"];
const places = ["Kochi", "Trivandrum", "Calicut", "Thrissur", "Kollam", "Bangalore", "Chennai", "Mumbai", "Delhi", "Hyderabad", "Pune", "Kannur", "Kottayam", "Alappuzha"];

export function generateMockStudents(count: number) {
    const students = [...mockStudents];

    for (let i = mockStudents.length + 1; i <= count; i++) {
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const studentClass = classes[Math.floor(Math.random() * classes.length)];
        const technicalSkills = Array.from({ length: Math.floor(Math.random() * 3) + 1 }, () => skills[Math.floor(Math.random() * skills.length)]);
        const familiarWith = Array.from({ length: Math.floor(Math.random() * 2) + 1 }, () => tools[Math.floor(Math.random() * tools.length)]);
        const hobbies = Array.from({ length: Math.floor(Math.random() * 2) + 1 }, () => hobbiesList[Math.floor(Math.random() * hobbiesList.length)]);
        const place = places[Math.floor(Math.random() * places.length)];

        students.push({
            id: i,
            name: `${firstName} ${lastName}`,
            class: studentClass,
            technicalSkills: [...new Set(technicalSkills)], // Remove duplicates
            familiarWith: [...new Set(familiarWith)],
            hobbies: [...new Set(hobbies)],
            place: place,
            email: `${firstName.toLowerCase()}.${lastName.toLowerCase().substring(0, 1)}@college.edu`,
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${firstName}${i}`
        });
    }

    return students;
}
