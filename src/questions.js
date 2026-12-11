const questions = [
  {
    question: "What is Express.js?",
    options: [
      "A JavaScript framework for building web applications and APIs",
      "A database management system",
      "A frontend UI library",
      "A JavaScript testing framework"
    ],
    correctAnswer: 0,
    explanation: "Express.js is a Node.js web framework used to build web applications and APIs."
  },
  {
    question: "Which command installs Express.js?",
    options: [
      "npm install express",
      "npm create express",
      "node install express",
      "npm add node-express"
    ],
    correctAnswer: 0,
    explanation: "npm install express installs Express.js as a project dependency."
  },
  {
    question: "How do you create an Express application?",
    options: [
      "express.create()",
      "const app = express()",
      "new Express()",
      "http.createExpress()"
    ],
    correctAnswer: 1,
    explanation: "Calling express() creates an Express application instance."
  },
  {
    question: "Which method handles HTTP GET requests?",
    options: [
      "app.post()",
      "app.put()",
      "app.get()",
      "app.fetch()"
    ],
    correctAnswer: 2,
    explanation: "app.get() registers a route handler for HTTP GET requests."
  },
  {
    question: "What is middleware in Express.js?",
    options: [
      "A function that executes during the request-response cycle",
      "A database query handler",
      "A JavaScript compiler",
      "A frontend event handler"
    ],
    correctAnswer: 0,
    explanation: "Middleware functions can access the request and response objects and execute code during the request-response cycle."
  },
  {
    question: "Which method parses incoming JSON request bodies?",
    options: [
      "express.json()",
      "express.urlencoded()",
      "express.static()",
      "express.router()"
    ],
    correctAnswer: 0,
    explanation: "express.json() parses incoming requests with JSON payloads."
  },
  {
    question: "What does res.send() do?",
    options: [
      "Receives data from the client",
      "Sends a response to the client",
      "Creates a new route",
      "Starts the Express server"
    ],
    correctAnswer: 1,
    explanation: "res.send() sends an HTTP response to the client."
  },
  {
    question: "What happens if middleware does not call next() or send a response?",
    options: [
      "Express automatically skips it",
      "The request may remain pending",
      "Express restarts the server",
      "The middleware executes again"
    ],
    correctAnswer: 1,
    explanation: "Without next() or a response, the request-response cycle may remain unfinished."
  },
  {
    question: "How do you access the ID in the route /users/:id?",
    options: [
      "req.query.id",
      "req.body.id",
      "req.params.id",
      "req.url.id"
    ],
    correctAnswer: 2,
    explanation: "Express stores route parameters in req.params."
  },
  {
    question: "Which is the correct error-handling middleware signature?",
    options: [
      "(req, res, next) => {}",
      "(err, req, res) => {}",
      "(err, req, res, next) => {}",
      "(req, err, res, next) => {}"
    ],
    correctAnswer: 2,
    explanation: "Express error-handling middleware uses four parameters: err, req, res, and next."
  }
];

export { questions };
