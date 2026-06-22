import ReactDOM from "react-dom/client";
import App from "./App";
import { Provider } from "react-redux";
import { store } from "./app/Store";
import "./index.css";
import { Toaster } from "react-hot-toast";
import "./utils/axiosConfig";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
    <Toaster position="top-right" />
  </Provider>
);
