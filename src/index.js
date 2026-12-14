import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { ChakraProvider } from "@chakra-ui/react";
import { BrowserRouter } from "react-router-dom";
import ChatProvider from "./Context/ChatProvider";
import { extendTheme } from "@chakra-ui/react";
import axios from "axios";
import { API_URL } from "./config/api";

axios.defaults.baseURL = API_URL;

const theme = extendTheme({
  fonts: {
    heading: "'Manrope', sans-serif",
    body: "'Manrope', sans-serif",
  },
  colors: {
    brand: {
      50: "#eef7ff",
      100: "#d8ecff",
      500: "#4f46e5",
      600: "#4338ca",
      700: "#3730a3",
    },
  },
  styles: {
    global: {
      body: { bg: "#f6f7fb", color: "#172033" },
    },
  },
  radii: { xl: "18px", "2xl": "24px" },
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <ChakraProvider theme={theme}>
    <BrowserRouter>
      <ChatProvider>
        <App />
      </ChatProvider>
    </BrowserRouter>
  </ChakraProvider>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
