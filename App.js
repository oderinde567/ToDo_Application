import { Provider } from "react-redux";
import { store } from "./redux/store";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

function App() {
  return (
    <Provider store={store}>
      <AddTask />
      <ListTask />
    </Provider>
  );
}

export default App;
