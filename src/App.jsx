import { Quiz } from "./components/Quiz";
import { AnswerContexProvider } from "./store/answers-context";

function App() {
  return (
    <main className="h-screen w-full flex items-center justify-center">
      <AnswerContexProvider>
        <Quiz />
      </AnswerContexProvider>
    </main>
  );
}

export default App;
