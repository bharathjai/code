
import { firestore } from './firebase';
import { doc, getDoc, setDoc, runTransaction } from 'firebase/firestore';

export type MCQQuestion = {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
};

export const mcqQuestions: MCQQuestion[] = [
  {
    id: 1,
    question: "What is the time complexity of a binary search algorithm?",
    options: ["O(n)", "O(log n)", "O(n^2)", "O(1)"],
    correctAnswer: "O(log n)",
    explanation: "Binary search works on sorted arrays and divides the search interval in half at each step."
  },
  {
    id: 2,
    question: "Which of the following is NOT a pillar of Object-Oriented Programming (OOP)?",
    options: ["Inheritance", "Encapsulation", "Polymorphism", "Compilation"],
    correctAnswer: "Compilation",
    explanation: "Compilation is the process of converting source code to machine code, not a principle of OOP."
  },
  {
    id: 3,
    question: "What does SQL stand for?",
    options: ["Structured Query Language", "Strong Question Language", "Structured Question List", "Simple Query Language"],
    correctAnswer: "Structured Query Language",
    explanation: "SQL is the standard language for relational database management systems."
  },
  {
    id: 4,
    question: "Which data structure uses LIFO (Last-In, First-Out)?",
    options: ["Queue", "Stack", "Linked List", "Tree"],
    correctAnswer: "Stack",
    explanation: "A stack follows the LIFO principle, where the last element added is the first one to be removed."
  },
  {
    id: 5,
    question: "What is the main purpose of a constructor in a class?",
    options: ["To destroy the object", "To initialize the object's state", "To perform a calculation", "To display output"],
    correctAnswer: "To initialize the object's state",
    explanation: "A constructor is a special method called when an object is created to set up its initial values."
  },
  {
    id: 6,
    question: "In web development, what does CSS stand for?",
    options: ["Cascading Style Sheets", "Creative Style System", "Computer Style Sheets", "Colorful Style Sheets"],
    correctAnswer: "Cascading Style Sheets",
    explanation: "CSS is used to describe the presentation of a document written in a markup language like HTML."
  },
  {
    id: 7,
    question: "Which of these is NOT a primitive data type in Java?",
    options: ["int", "boolean", "String", "char"],
    correctAnswer: "String",
    explanation: "In Java, String is an object (a class), not a primitive type."
  },
  {
    id: 8,
    question: "What is the result of 10 % 3?",
    options: ["1", "3", "0", "0.33"],
    correctAnswer: "1",
    explanation: "The modulo operator (%) returns the remainder of a division. 10 divided by 3 is 3 with a remainder of 1."
  },
  {
    id: 9,
    question: "Which protocol is used to send email?",
    options: ["FTP", "HTTP", "SMTP", "POP3"],
    correctAnswer: "SMTP",
    explanation: "SMTP (Simple Mail Transfer Protocol) is the standard protocol for sending emails across the Internet."
  },
  {
    id: 10,
    question: "A _______ is a software that converts a program written in a high-level language into machine code.",
    options: ["Compiler", "Interpreter", "Debugger", "Linker"],
    correctAnswer: "Compiler",
    explanation: "A compiler translates the entire source code at once before execution."
  },
  {
    id: 11,
    question: "What does 'git clone' do?",
    options: ["Creates a new branch", "Creates a local copy of a remote repository", "Deletes a repository", "Uploads files to a repository"],
    correctAnswer: "Creates a local copy of a remote repository",
    explanation: "git clone is used to point to an existing repo and make a clone or copy of that repo at in a new directory, at another location."
  },
  {
    id: 12,
    question: "What is the default port for HTTPS?",
    options: ["80", "21", "443", "8080"],
    correctAnswer: "443",
    explanation: "Port 443 is the standard port for HTTPS traffic, while port 80 is for unsecure HTTP."
  },
  {
    id: 13,
    question: "In the context of APIs, what does REST stand for?",
    options: ["Representational State Transfer", "Remote Execution State Transfer", "Real-time State Transfer", "Resourceful State Transaction"],
    correctAnswer: "Representational State Transfer",
    explanation: "REST is an architectural style for designing networked applications."
  },
  {
    id: 14,
    question: "Which data structure is ideal for implementing a priority queue?",
    options: ["Stack", "Array", "Heap", "Linked List"],
    correctAnswer: "Heap",
    explanation: "A Heap is a tree-based data structure that satisfies the heap property, making it efficient for priority queue operations."
  },
  {
    id: 15,
    question: "What is the purpose of the 'finally' block in a try-catch-finally statement?",
    options: ["To catch exceptions", "To execute code only if an exception occurs", "To execute code regardless of whether an exception occurs", "To define the exception type"],
    correctAnswer: "To execute code regardless of whether an exception occurs",
    explanation: "The 'finally' block is used for cleanup code that must always be executed, such as closing files or network connections."
  },
  {
    id: 16,
    question: "What is the hexadecimal representation of the decimal number 10?",
    options: ["A", "B", "10", "F"],
    correctAnswer: "A",
    explanation: "Hexadecimal is a base-16 system. The digits are 0-9 followed by A (10), B (11), C (12), D (13), E (14), and F (15)."
  },
  {
    id: 17,
    question: "Which of the following is a dynamically typed language?",
    options: ["C++", "Java", "Python", "C#"],
    correctAnswer: "Python",
    explanation: "In dynamically typed languages like Python, type checking is performed at runtime."
  },
  {
    id: 18,
    question: "What is the primary key in a database table?",
    options: ["A key used for encryption", "A unique identifier for each record", "A key to link to another table", "A key that is not important"],
    correctAnswer: "A unique identifier for each record",
    explanation: "A primary key must contain unique values and cannot contain NULL values. It uniquely identifies each row."
  },
  {
    id: 19,
    question: "Which algorithm is used for finding the shortest path in a weighted graph?",
    options: ["Depth First Search (DFS)", "Breadth First Search (BFS)", "Dijkstra's Algorithm", "Merge Sort"],
    correctAnswer: "Dijkstra's Algorithm",
    explanation: "Dijkstra's algorithm is a classic algorithm for finding the shortest paths between nodes in a graph."
  },
  {
    id: 20,
    question: "What is JSON?",
    options: ["Java Style Object Notation", "JavaScript Object Notation", "JavaScript Online Notation", "Java System Object Network"],
    correctAnswer: "JavaScript Object Notation",
    explanation: "JSON is a lightweight format for storing and transporting data, often used when data is sent from a server to a web page."
  },
  {
    id: 21,
    question: "What is the purpose of an index in a database?",
    options: ["To make the database larger", "To slow down data retrieval", "To speed up the retrieval of rows from a table", "To provide a backup"],
    correctAnswer: "To speed up the retrieval of rows from a table",
    explanation: "Indexes are used to quickly locate data without having to search every row in a database table every time a table is accessed."
  },
  {
    id: 22,
    question: "Which of the following is not a version control system?",
    options: ["Git", "SVN", "Mercurial", "Jira"],
    correctAnswer: "Jira",
    explanation: "Jira is a project management and issue tracking tool, not a version control system like Git, SVN, or Mercurial."
  },
  {
    id: 23,
    question: "What does 'API' stand for?",
    options: ["Application Programming Interface", "Advanced Programming Interface", "Application Protocol Interface", "Automated Programming Interface"],
    correctAnswer: "Application Programming Interface",
    explanation: "An API is a set of rules and definitions that allows different software applications to communicate with each other."
  },
  {
    id: 24,
    question: "In Python, how do you start a single-line comment?",
    options: ["//", "/*", "#", "<!--"],
    correctAnswer: "#",
    explanation: "In Python, the '#' symbol is used to start a comment that extends to the end of the line."
  },
  {
    id: 25,
    question: "What data structure does a queue implement?",
    options: ["LIFO (Last-In, First-Out)", "FIFO (First-In, First-Out)", "FILO (First-In, Last-Out)", "LILO (Last-In, Last-Out)"],
    correctAnswer: "FIFO (First-In, First-Out)",
    explanation: "A queue follows the FIFO principle, where the first element added is the first one to be removed, like a waiting line."
  },
  {
    id: 26,
    question: "What is recursion?",
    options: ["A loop that never ends", "A function that calls itself", "A data structure", "A sorting algorithm"],
    correctAnswer: "A function that calls itself",
    explanation: "Recursion is a programming technique where a function solves a problem by calling itself with smaller instances of the same problem."
  },
  {
    id: 27,
    question: "Which of the following is a NoSQL database?",
    options: ["MySQL", "PostgreSQL", "MongoDB", "Oracle"],
    correctAnswer: "MongoDB",
    explanation: "MongoDB is a popular NoSQL database that stores data in flexible, JSON-like documents."
  },
  {
    id: 28,
    question: "What is the Big O notation for the best-case scenario of Bubble Sort?",
    options: ["O(n^2)", "O(log n)", "O(n log n)", "O(n)"],
    correctAnswer: "O(n)",
    explanation: "The best-case for Bubble Sort occurs when the array is already sorted. An optimized version can detect this and finish in linear time."
  },
  {
    id: 29,
    question: "What does the 'chmod' command do in Unix/Linux?",
    options: ["Change the file owner", "Change the file permissions", "Change the file name", "Create a new file"],
    correctAnswer: "Change the file permissions",
    explanation: "The 'chmod' command is used to change the access permissions (read, write, execute) of files and directories."
  },
  {
    id: 30,
    question: "What is the role of a DNS server?",
    options: ["To store website files", "To translate domain names to IP addresses", "To secure network connections", "To send emails"],
    correctAnswer: "To translate domain names to IP addresses",
    explanation: "The Domain Name System (DNS) is the phonebook of the Internet, translating human-readable domain names (like www.google.com) to machine-readable IP addresses."
  }
];

export async function markRound1AsCompleted(teamName: string) {
    const progressDocRef = doc(firestore, "progress", teamName);
    await runTransaction(firestore, async (transaction) => {
        const progressDoc = await transaction.get(progressDocRef);
        if (!progressDoc.exists()) {
            transaction.set(progressDocRef, { round1Completed: true });
        } else {
            transaction.update(progressDocRef, { round1Completed: true });
        }
    });
}

export async function getRound1CompletedTeams(teamName: string): Promise<boolean> {
    const progressDocRef = doc(firestore, "progress", teamName);
    const docSnap = await getDoc(progressDocRef);
    if (docSnap.exists()) {
        return docSnap.data().round1Completed || false;
    }
    return false;
}
