import React, { Suspense } from "react";
import Countries from "../component/Countries";

const countriesPromise = fetch(
  "https://studies.cs.helsinki.fi/restcountries/api/all",
).then((res) => res.json());

const CountriesApi = () => {
  return (
    <div>
      <Suspense>
        <Countries countriesPromise={countriesPromise}> </Countries>
      </Suspense>
    </div>
  );
};

export default CountriesApi;
