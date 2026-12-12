const questions = [
  {
    id: 1,
    question: "What is Express.js?",
    options: [
      "A JavaScript framework for building web applications and APIs",
      "A database management system",
      "A frontend UI library",
      "A JavaScript testing framework"
    ],
    correctAnswer: "A JavaScript framework for building web applications and APIs",
    explanation: "Express.js is a Node.js web framework used to build web applications and APIs."
  },
  {
    id: 2,
    question: "Which command installs Express.js?",
    options: [
      "npm install express",
      "npm create express",
      "node install express",
      "npm add node-express"
    ],
    correctAnswer: "npm install express",
    explanation: "npm install express installs Express.js as a project dependency."
  },
  {
    id: 3,
    question: "How do you create an Express application?",
    options: [
      "express.create()",
      "const app = express()",
      "new Express()",
      "http.createExpress()"
    ],
    correctAnswer: "const app = express()",
    explanation: "Calling express() creates an Express application instance."
  },
  {
    id: 4,
    question: "Which method handles HTTP GET requests?",
    options: [
      "app.post()",
      "app.put()",
      "app.get()",
      "app.fetch()"
    ],
    correctAnswer: "app.get()",
    explanation: "app.get() registers a route handler for HTTP GET requests."
  },
  {
    id: 5,
    question: "What is middleware in Express.js?",
    options: [
      "A function that executes during the request-response cycle",
      "A database query handler",
      "A JavaScript compiler",
      "A frontend event handler"
    ],
    correctAnswer: "A function that executes during the request-response cycle",
    explanation: "Middleware functions can access the request and response objects and execute code during the request-response cycle."
  },
  {
    id: 6,
    question: "Which method parses incoming JSON request bodies?",
    options: [
      "express.json()",
      "express.urlencoded()",
      "express.static()",
      "express.router()"
    ],
    correctAnswer: "express.json()",
    explanation: "express.json() parses incoming requests with JSON payloads."
  },
  {
    id: 7,
    question: "What does res.send() do?",
    options: [
      "Receives data from the client",
      "Sends a response to the client",
      "Creates a new route",
      "Starts the Express server"
    ],
    correctAnswer: "What does res.send() do?",
    explanation: "res.send() sends an HTTP response to the client."
  },
  {
    id: 8,
    question: "What happens if middleware does not call next() or send a response?",
    options: [
      "Express automatically skips it",
      "The request may remain pending",
      "Express restarts the server",
      "The middleware executes again"
    ],
    correctAnswer: "The request may remain pending",
    explanation: "Without next() or a response, the request-response cycle may remain unfinished."
  },
  {
    id: 9,
    question: "How do you access the ID in the route /users/:id?",
    options: [
      "req.query.id",
      "req.body.id",
      "req.params.id",
      "req.url.id"
    ],
    correctAnswer: "req.params.id",
    explanation: "Express stores route parameters in req.params."
  },
  {
    id: 10,
    question: "Which is the correct error-handling middleware signature?",
    options: [
      "(req, res, next) => {}",
      "(err, req, res) => {}",
      "(err, req, res, next) => {}",
      "(req, err, res, next) => {}"
    ],
    correctAnswer: "(err, req, res, next) => {}",
    explanation: "Express error-handling middleware uses four parameters: err, req, res, and next."
  }
];

export { questions };
