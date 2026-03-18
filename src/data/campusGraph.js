const campusGraph = {
  "Main Gate": [
    { node: "Main Block", distance: 50 },
    { node: "Parking", distance: 30 },
    { node: "SECE Circle", distance: 40 },
  ],

  "Main Block": [
    { node: "Main Gate", distance: 50 },
    { node: "Library", distance: 40 },
    { node: "IT Centre", distance: 60 },
  ],

  "Library": [
    { node: "Main Block", distance: 40 },
    { node: "Auditorium First Floor", distance: 30 },
  ],

  "IT Centre": [
    { node: "Main Block", distance: 60 },
    { node: "CODE Studio", distance: 20 },
    { node: "Cloud Lab", distance: 25 },
  ],

  "CODE Studio": [
    { node: "IT Centre", distance: 20 },
    { node: "Full Stack Java", distance: 15 },
  ],

  "Cloud Lab": [
    { node: "IT Centre", distance: 25 },
    { node: "Advanced IoT", distance: 20 },
  ],

  "Advanced IoT": [
    { node: "Cloud Lab", distance: 20 },
  ],

  "Full Stack Java": [
    { node: "CODE Studio", distance: 15 },
  ],

  "Parking": [
    { node: "Main Gate", distance: 30 },
    { node: "Medical Centre", distance: 20 },
  ],

  "Medical Centre": [
    { node: "Parking", distance: 20 },
  ],

  "SECE Circle": [
    { node: "Main Gate", distance: 40 },
    { node: "Open Air Theatre", distance: 50 },
  ],

  "Open Air Theatre": [
    { node: "SECE Circle", distance: 50 },
    { node: "Amenity Centre", distance: 30 },
  ],

  "Amenity Centre": [
    { node: "Open Air Theatre", distance: 30 },
    { node: "Boys Hostel", distance: 60 },
    { node: "Girls Hostel", distance: 60 },
  ],

  "Boys Hostel": [
    { node: "Amenity Centre", distance: 60 },
  ],

  "Girls Hostel": [
    { node: "Amenity Centre", distance: 60 },
  ],

  "Ignite": [
    { node: "Co Working Space", distance: 20 },
  ],

  "Co Working Space": [
    { node: "Ignite", distance: 20 },
    { node: "Makerspace", distance: 25 },
  ],

  "Makerspace": [
    { node: "Co Working Space", distance: 25 },
    { node: "Rapid Prototype", distance: 20 },
  ],

  "Rapid Prototype": [
    { node: "Makerspace", distance: 20 },
    { node: "Robotics", distance: 15 },
  ],

  "Robotics": [
    { node: "Rapid Prototype", distance: 15 },
  ],

  "AI&DS Block": [
    { node: "CCE Block", distance: 30 },
  ],

  "CCE Block": [
    { node: "AI&DS Block", distance: 30 },
    { node: "Mechanical Block", distance: 35 },
  ],

  "Mechanical Block": [
    { node: "CCE Block", distance: 35 },
    { node: "Thermal Cutting Lab", distance: 20 },
  ],

  "Thermal Cutting Lab": [
    { node: "Mechanical Block", distance: 20 },
  ],

  "EEE Lab": [
    { node: "Mechanical Block", distance: 25 },
  ],

  "Higher Education Centre": [
    { node: "Smart Classroom", distance: 20 },
  ],

  "Smart Classroom": [
    { node: "Higher Education Centre", distance: 20 },
  ],

  "Data Science": [
    { node: "Information", distance: 15 },
  ],

  "Information": [
    { node: "Data Science", distance: 15 },
    { node: "AI & Machine Learning", distance: 20 },
  ],

  "AI & Machine Learning": [
    { node: "Information", distance: 20 },
  ],

  "Auditorium First Floor": [
    { node: "Library", distance: 30 },
    { node: "Auditorium Second Floor", distance: 10 },
  ],

  "Auditorium Second Floor": [
    { node: "Auditorium First Floor", distance: 10 },
  ],

  "Guest Room": [
    { node: "GD Hall", distance: 10 },
  ],

  "GD Hall": [
    { node: "Guest Room", distance: 10 },
    { node: "Interview Room", distance: 10 },
  ],

  "Interview Room": [
    { node: "GD Hall", distance: 10 },
  ],

  "NCC & NSS Block": [
    { node: "Temple", distance: 25 },
  ],

  "Temple": [
    { node: "NCC & NSS Block", distance: 25 },
  ],

  "Music Studio": [
    { node: "Amenity Centre", distance: 40 },
  ],
};

export default campusGraph;