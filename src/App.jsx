import { Suspense } from "react";
import "./App.css";
import Countries from "./component/Countries";
import CountriesApi from "./api/CountriesApi";

function App() {
  return (
    <>
    <CountriesApi></CountriesApi>
    </>
  );
}

export default App;
