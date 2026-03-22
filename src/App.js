import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Mycomp } from "./component/Mycomp";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Mycomp/>
    </QueryClientProvider>
  );
}

export default App;